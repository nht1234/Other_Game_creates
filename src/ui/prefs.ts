/**
 * 화면 설정. 세이브(GameState)와 분리해 둔다.
 * 연출 속도 같은 건 캐릭터가 아니라 그 사람의 기기 취향이고,
 * 세이브를 주고받을 때 따라다니면 곤란하다.
 */

import { useSyncExternalStore } from 'react';

const KEY = 'gate-hunter:prefs';

export const BATTLE_SPEEDS = [1, 1.5, 2, 4] as const;
export type BattleSpeed = (typeof BATTLE_SPEEDS)[number];

export interface Prefs {
  /** 전투 연출 배속 */
  battleSpeed: BattleSpeed;
  /** 켜면 전투 연출을 건너뛰고 결과만 본다 */
  skipBattleAnim: boolean;
  /** 화면 흔들림 */
  screenShake: boolean;
  /** 피해 숫자 표시 */
  damageNumbers: boolean;
  /** 큰 기술·보스 등장 컷인 */
  cutIns: boolean;
  /** 서사 대사를 한 글자씩 */
  typewriter: boolean;
}

const DEFAULTS: Prefs = {
  battleSpeed: 1,
  skipBattleAnim: false,
  screenShake: true,
  damageNumbers: true,
  cutIns: true,
  typewriter: true,
};

let current: Prefs = { ...DEFAULTS };
let version = 0;
const listeners = new Set<() => void>();

function emit(): void {
  version += 1;
  for (const fn of listeners) fn();
}

function isSpeed(value: unknown): value is BattleSpeed {
  return BATTLE_SPEEDS.some((s) => s === value);
}

/** 저장된 설정을 읽어 온다. 실패해도 기본값으로 계속 간다. */
export function loadPrefs(): void {
  try {
    const raw = globalThis.localStorage?.getItem(KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw) as Partial<Prefs>;
    current = {
      battleSpeed: isSpeed(parsed.battleSpeed) ? parsed.battleSpeed : DEFAULTS.battleSpeed,
      skipBattleAnim: parsed.skipBattleAnim === true,
      screenShake: parsed.screenShake !== false,
      damageNumbers: parsed.damageNumbers !== false,
      cutIns: parsed.cutIns !== false,
      typewriter: parsed.typewriter !== false,
    };
    emit();
  } catch {
    // 설정을 못 읽는다고 게임을 못 할 이유는 없다
  }
}

export function setPref<K extends keyof Prefs>(key: K, value: Prefs[K]): void {
  if (current[key] === value) return;
  current = { ...current, [key]: value };
  emit();
  try {
    globalThis.localStorage?.setItem(KEY, JSON.stringify(current));
  } catch {
    // 저장 못 해도 이번 세션 동안은 적용된다
  }
}

export function getPrefs(): Prefs {
  return current;
}

export function usePrefs(): Prefs {
  useSyncExternalStore(
    (fn) => {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    () => version,
    () => version,
  );
  return current;
}
