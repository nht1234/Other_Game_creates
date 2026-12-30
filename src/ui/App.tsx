/** 최상위 앱 — 화면 전환과 상단 바 */

import { useEffect, useState } from 'react';
import type { GameState } from '../core/game.ts';
import { deleteSave, exportSave, importSave, isUsingTemporaryStorage } from '../core/save.ts';
import { Bar, RankBadge } from './components/Bars.tsx';
import { Moments } from './components/Moments.tsx';
import { gateThemeClass, gateThemeVars } from './gateTheme.tsx';
import { HUB } from '../content/world.ts';
import { registry } from '../core/registry.ts';
import { Awakening } from './screens/Awakening.tsx';
import { Gates } from './screens/Gates.tsx';
import { Chat } from './screens/Chat.tsx';
import { chatAttention } from '../core/chat.ts';
import { Inventory } from './screens/Inventory.tsx';
import { Skills } from './screens/Skills.tsx';
import { Status } from './screens/Status.tsx';
import { store, useGame } from './store.ts';
import { BATTLE_SPEEDS, setPref, usePrefs } from './prefs.ts';
import { currentDerived } from '../core/hunter.ts';

type Tab = 'gates' | 'chat' | 'status' | 'skills' | 'inventory' | 'system';

const TABS: { id: Tab; label: string; glyph: string }[] = [
  { id: 'gates', label: '게이트', glyph: '🌀' },
  { id: 'chat', label: '대화', glyph: '💬' },
  { id: 'status', label: '헌터', glyph: '🧬' },
  { id: 'skills', label: '스킬', glyph: '✦' },
  { id: 'inventory', label: '장비', glyph: '🎒' },
  { id: 'system', label: '설정', glyph: '⚙' },
];

export function App(): React.ReactElement {
  const game = useGame();
  const [tab, setTab] = useState<Tab>('gates');

  // 탭을 바꾸거나 새로 각성하면 맨 위에서 시작한다 (각성 화면에서 내려온 스크롤이 남아 거리가 안 보였다)
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [tab, game?.createdAt]);

  if (!game) return <Awakening />;

  const inCombat = game.run?.phase === 'combat';
  const chatCount = chatAttention(game).length;
  // 게이트 안에 있는 동안은 앱 전체가 그 게이트의 테마를 입는다
  const runGate = game.run ? registry.gates.get(game.run.gateId) : undefined;
  // 거리에 있을 때는 거리 테마
  const theme = runGate?.ui ?? HUB.ui;
  const runTheme = gateThemeClass(theme);
  const runVars = gateThemeVars(theme);

  return (
    <div className={`app ${runTheme}`} style={runVars}>
      <TopBar game={game} />

      <main className="app__main">
        {/* 탭을 바꿀 때마다 새로 마운트해 들어오는 연출을 다시 튼다 */}
        <div key={tab} className="screen-enter">
          {tab === 'gates' && <Gates game={game} />}
          {tab === 'chat' && <Chat game={game} />}
          {tab === 'status' && <Status game={game} />}
          {tab === 'skills' && <Skills game={game} />}
          {tab === 'inventory' && <Inventory game={game} />}
          {tab === 'system' && <System game={game} />}
        </div>
      </main>

      <Moments game={game} />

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
            {item.id === 'chat' && chatCount > 0 && <em className="tab__dot">{chatCount}</em>}
            {item.id === 'status' && game.hunter.statPoints > 0 && <em className="tab__dot">{game.hunter.statPoints}</em>}
            {item.id === 'skills' && game.hunter.skillPoints > 0 && <em className="tab__dot">{game.hunter.skillPoints}</em>}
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

function PresentationSettings(): React.ReactElement {
  const prefs = usePrefs();
  return (
    <div className="settings">
      <div className="settings__row">
        <div>
          <strong>연출 속도</strong>
          <p className="muted">전투 로그가 화면에 풀리는 속도입니다.</p>
        </div>
        <div className="speed-control">
          {BATTLE_SPEEDS.map((s) => (
            <button
              type="button"
              key={s}
              className={`speed-control__btn ${
                !prefs.skipBattleAnim && prefs.battleSpeed === s ? 'speed-control__btn--on' : ''
              }`}
              onClick={() => {
                setPref('skipBattleAnim', false);
                setPref('battleSpeed', s);
              }}
            >
              {s}×
            </button>
          ))}
          <button
            type="button"
            className={`speed-control__btn ${prefs.skipBattleAnim ? 'speed-control__btn--on' : ''}`}
            onClick={() => setPref('skipBattleAnim', !prefs.skipBattleAnim)}
          >
            즉시
          </button>
        </div>
      </div>

      <Toggle
        label="피해 숫자"
        hint="맞은 자리에 숫자가 떠오릅니다."
        on={prefs.damageNumbers}
        onToggle={() => setPref('damageNumbers', !prefs.damageNumbers)}
      />
      <Toggle
        label="컷인"
        hint="큰 기술과 보스 등장 때 화면을 가로지르는 연출이 나옵니다."
        on={prefs.cutIns}
        onToggle={() => setPref('cutIns', !prefs.cutIns)}
      />
      <Toggle
        label="대사 타이핑"
        hint="서사 대사가 한 글자씩 나옵니다. 끄면 문장이 한 번에 나옵니다."
        on={prefs.typewriter}
        onToggle={() => setPref('typewriter', !prefs.typewriter)}
      />
      <Toggle
        label="화면 흔들림"
        hint="치명타나 격파 때 화면이 흔들립니다."
        on={prefs.screenShake}
        onToggle={() => setPref('screenShake', !prefs.screenShake)}
      />
    </div>
  );
}

function Toggle({
  label,
  hint,
  on,
  onToggle,
}: {
  label: string;
  hint: string;
  on: boolean;
  onToggle: () => void;
}): React.ReactElement {
  return (
    <div className="settings__row">
      <div>
        <strong>{label}</strong>
        <p className="muted">{hint}</p>
      </div>
      <button
        type="button"
        className={`toggle ${on ? 'toggle--on' : ''}`}
        role="switch"
        aria-checked={on}
        aria-label={label}
        onClick={onToggle}
      >
        <span className="toggle__knob" />
      </button>
    </div>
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
        <h3>전투 연출</h3>
        <PresentationSettings />
      </div>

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
