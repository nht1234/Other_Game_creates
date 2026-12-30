/** 앱 진입점 — 콘텐츠 등록, 에셋 매니페스트 로드, 세이브 복원 */

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { registerContent, verifyContent } from './content/index.ts';
import { loadAssetManifest } from './core/art.ts';
import { App } from './ui/App.tsx';
import { loadPrefs } from './ui/prefs.ts';
import { store } from './ui/store.ts';
import './ui/styles.css';
import './ui/anime.css';

async function boot(): Promise<void> {
  registerContent();
  verifyContent();

  // 아트가 아직 없어도 게임은 플레이스홀더로 정상 동작한다.
  await loadAssetManifest(import.meta.env.BASE_URL);

  loadPrefs();
  store.loadFromStorage();

  // 자동 저장은 0.6초 늦게 한다. 그 사이에 탭을 닫으면 마지막 행동이 사라지므로 닫기 전에 비운다.
  window.addEventListener('pagehide', () => store.flush());
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') store.flush();
  });

  const root = document.getElementById('root');
  if (!root) throw new Error('#root 를 찾을 수 없습니다');
  createRoot(root).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}

void boot();
