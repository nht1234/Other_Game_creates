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

  const root = document.getElementById('root');
  if (!root) throw new Error('#root 를 찾을 수 없습니다');
  createRoot(root).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}

void boot();
