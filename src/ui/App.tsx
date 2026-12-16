/** 최상위 앱 — 화면 전환과 상단 바 */

import { useState } from 'react';
import type { GameState } from '../core/game.ts';
import { deleteSave, exportSave, importSave, isUsingTemporaryStorage } from '../core/save.ts';
import { Bar, RankBadge } from './components/Bars.tsx';
import { Awakening } from './screens/Awakening.tsx';
import { Gates } from './screens/Gates.tsx';
import { Inventory } from './screens/Inventory.tsx';
import { Skills } from './screens/Skills.tsx';
import { Status } from './screens/Status.tsx';
import { store, useGame } from './store.ts';
import { currentDerived } from '../core/hunter.ts';

type Tab = 'gates' | 'status' | 'skills' | 'inventory' | 'system';

const TABS: { id: Tab; label: string; glyph: string }[] = [
  { id: 'gates', label: '게이트', glyph: '🌀' },
  { id: 'status', label: '헌터', glyph: '🧬' },
  { id: 'skills', label: '스킬', glyph: '✦' },
  { id: 'inventory', label: '장비', glyph: '🎒' },
  { id: 'system', label: '설정', glyph: '⚙' },
];

export function App(): React.ReactElement {
  const game = useGame();
  const [tab, setTab] = useState<Tab>('gates');

  if (!game) return <Awakening />;

  const inCombat = game.run?.phase === 'combat';

  return (
    <div className="app">
      <TopBar game={game} />

      <main className="app__main">
        {tab === 'gates' && <Gates game={game} />}
        {tab === 'status' && <Status game={game} />}
        {tab === 'skills' && <Skills game={game} />}
        {tab === 'inventory' && <Inventory game={game} />}
        {tab === 'system' && <System game={game} />}
      </main>

      <nav className="app__tabs">
        {TABS.map((item) => (
          <button
            type="button"
            key={item.id}
            className={`tab ${tab === item.id ? 'tab--active' : ''}`}
            disabled={inCombat && item.id !== 'gates'}
            title={inCombat && item.id !== 'gates' ? '전투 중에는 이동할 수 없습니다' : undefined}
            onClick={() => setTab(item.id)}
          >
            <span aria-hidden="true">{item.glyph}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}

function TopBar({ game }: { game: GameState }): React.ReactElement {
  const hunter = game.hunter;
  const derived = currentDerived(hunter);
  const latest = game.log[game.log.length - 1];

  return (
    <header className="topbar">
      <div className="topbar__ident">
        <RankBadge rank={hunter.rank} size="sm" />
        <div>
          <strong>{hunter.name}</strong>
          <span className="muted"> Lv.{hunter.level}</span>
        </div>
      </div>
      <div className="topbar__bars">
        <Bar value={hunter.hp} max={derived.maxHp} kind="hp" compact />
        <Bar value={hunter.mp} max={derived.maxMp} kind="mp" compact />
        <Bar value={hunter.exp} max={hunter.expToNext} kind="exp" compact />
      </div>
      <div className="topbar__gold">{game.gold.toLocaleString()} G</div>
      {latest && <p className="topbar__ticker">{latest}</p>}
    </header>
  );
}

function System({ game }: { game: GameState }): React.ReactElement {
  const [code, setCode] = useState('');
  const [message, setMessage] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);
  const temporary = isUsingTemporaryStorage();

  return (
    <div className="system">
      <header className="section-head">
        <h2>설정</h2>
        <p className="muted">진행 상황은 브라우저에 자동 저장됩니다.</p>
      </header>

      {temporary && (
        <div className="panel panel--notice">
          <div>
            <strong>이 환경에서는 브라우저 저장소를 쓸 수 없습니다</strong>
            <p className="muted">
              진행 상황이 탭을 닫으면 사라집니다. 이어서 하려면 아래에서 세이브를 내보내
              텍스트로 보관해 두세요.
            </p>
          </div>
        </div>
      )}

      <div className="panel">
        <h3>저장</h3>
        <div className="panel__actions">
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => setMessage(store.saveNow() ? '저장했습니다.' : '저장에 실패했습니다.')}
          >
            지금 저장
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => {
              setCode(exportSave(game));
              setMessage('아래 문자열을 복사해 보관하세요.');
            }}
          >
            세이브 내보내기
          </button>
        </div>
      </div>

      <div className="panel">
        <h3>불러오기</h3>
        <textarea
          className="code-area"
          value={code}
          rows={5}
          placeholder="내보낸 세이브 문자열을 붙여넣으세요"
          onChange={(e) => setCode(e.target.value)}
        />
        <div className="panel__actions">
          <button
            type="button"
            className="btn"
            disabled={code.trim().length === 0}
            onClick={() => {
              const { state, error } = importSave(code);
              if (state) {
                store.set(state);
                setMessage('불러왔습니다.');
              } else {
                setMessage(error ?? '불러오기에 실패했습니다.');
              }
            }}
          >
            이 세이브로 교체
          </button>
        </div>
      </div>

      <div className="panel panel--danger">
        <h3>기록 삭제</h3>
        <p className="muted">현재 헌터를 지우고 처음부터 다시 시작합니다. 되돌릴 수 없습니다.</p>
        {confirmDelete ? (
          <div className="panel__actions">
            <button
              type="button"
              className="btn btn--danger"
              onClick={() => {
                deleteSave();
                setConfirmDelete(false);
                store.set(null);
              }}
            >
              정말 삭제합니다
            </button>
            <button type="button" className="btn" onClick={() => setConfirmDelete(false)}>
              취소
            </button>
          </div>
        ) : (
          <button type="button" className="btn btn--danger" onClick={() => setConfirmDelete(true)}>
            삭제하고 새로 각성
          </button>
        )}
      </div>

      {message && <p className="system__message">{message}</p>}

      <div className="panel panel--muted">
        <h4>알림 기록</h4>
        {game.log
          .slice(-20)
          .reverse()
          .map((line, i) => (
            <p key={`${game.log.length - i}`} className="muted">
              {line}
            </p>
          ))}
      </div>
    </div>
  );
}
