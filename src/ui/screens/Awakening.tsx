/** 각성 화면 — 새 헌터를 만든다. */

import { useState } from 'react';
import { CLASSES } from '../../content/index.ts';
import { deriveStats } from '../../core/formulas.ts';
import { STAT_KEYS, STAT_LABEL } from '../../core/types.ts';
import { Art } from '../components/Art.tsx';
import { store } from '../store.ts';
import { hasSave, slotInfo } from '../../core/save.ts';

export function Awakening(): React.ReactElement {
  const [name, setName] = useState('');
  const [classId, setClassId] = useState(CLASSES[0]!.id);
  const selected = CLASSES.find((c) => c.id === classId)!;
  const derived = deriveStats(selected.baseStats, 1);
  const existing = hasSave() ? slotInfo() : null;

  const start = () => {
    const trimmed = name.trim();
    store.startNew({ hunterName: trimmed.length > 0 ? trimmed : '이름없는 헌터', classId });
  };

  return (
    <div className="awakening">
      <header className="awakening__head">
        <p className="eyebrow">대한민국 헌터 관리 협회 · 각성자 등록</p>
        <h1>각성 판정</h1>
        <p className="lede">
          게이트가 열린 지 11년. 당신의 마나 회로가 오늘 처음으로 반응했습니다.
          <br />
          계열을 선택하면 협회 등록이 완료되고, E급 헌터 자격이 부여됩니다.
        </p>
      </header>

      {existing && (
        <div className="panel panel--notice">
          <div>
            <strong>이어서 할 수 있는 기록이 있습니다</strong>
            <p className="muted">
              {existing.hunterName} · Lv.{existing.level} · {existing.rank}급
            </p>
          </div>
          <button type="button" className="btn btn--ghost" onClick={() => store.loadFromStorage()}>
            이어하기
          </button>
        </div>
      )}

      <label className="field">
        <span>헌터명</span>
        <input
          type="text"
          value={name}
          maxLength={12}
          placeholder="이름을 입력하세요"
          onChange={(e) => setName(e.target.value)}
        />
      </label>

      <div className="class-grid">
        {CLASSES.map((cls) => (
          <button
            type="button"
            key={cls.id}
            className={`class-card ${cls.id === classId ? 'class-card--active' : ''}`}
            onClick={() => setClassId(cls.id)}
          >
            <Art
              refs={cls.art}
              slot="portrait"
              glyph={cls.glyph}
              label={cls.name}
              className="class-card__art"
            />
            <strong>{cls.name}</strong>
            <span className="muted">{cls.tagline}</span>
          </button>
        ))}
      </div>

      <div className="panel">
        <h2>{selected.name}</h2>
        <p>{selected.description}</p>
        <div className="stat-row">
          {STAT_KEYS.map((key) => (
            <div key={key} className="stat-row__item">
              <span className="muted">{STAT_LABEL[key]}</span>
              <strong>{selected.baseStats[key]}</strong>
            </div>
          ))}
        </div>
        <div className="stat-row stat-row--derived">
          <div className="stat-row__item">
            <span className="muted">최대 체력</span>
            <strong>{derived.maxHp}</strong>
          </div>
          <div className="stat-row__item">
            <span className="muted">최대 마나</span>
            <strong>{derived.maxMp}</strong>
          </div>
          <div className="stat-row__item">
            <span className="muted">공격</span>
            <strong>{derived.atk}</strong>
          </div>
          <div className="stat-row__item">
            <span className="muted">마력</span>
            <strong>{derived.mag}</strong>
          </div>
          <div className="stat-row__item">
            <span className="muted">속도</span>
            <strong>{derived.speed}</strong>
          </div>
        </div>
      </div>

      <button type="button" className="btn btn--primary btn--wide" onClick={start}>
        각성하기
      </button>
    </div>
  );
}
