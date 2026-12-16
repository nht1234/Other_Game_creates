import { describe, expect, it } from 'vitest';
import { hasBatchim, josa, w } from '../core/korean.ts';

describe('hasBatchim', () => {
  it('한글 받침을 판정한다', () => {
    expect(hasBatchim('고블린')).toBe(true);
    expect(hasBatchim('슬라임')).toBe(true);
    expect(hasBatchim('마녀')).toBe(false);
    expect(hasBatchim('드레이크')).toBe(false);
  });

  it('영문과 숫자도 발음 기준으로 판정한다', () => {
    expect(hasBatchim('Hunter')).toBe(true); // r
    expect(hasBatchim('Lv.2')).toBe(false); // 이
    expect(hasBatchim('Lv.3')).toBe(true); // 삼
  });

  it('빈 문자열은 판단하지 않는다', () => {
    expect(hasBatchim('   ')).toBeNull();
  });
});

describe('josa', () => {
  it('받침 유무에 따라 조사를 고른다', () => {
    expect(josa('고블린', '은/는')).toBe('은');
    expect(josa('마녀', '은/는')).toBe('는');
    expect(josa('고블린', '이/가')).toBe('이');
    expect(josa('마녀', '이/가')).toBe('가');
    expect(josa('포션', '을/를')).toBe('을');
    expect(josa('포션들', '을/를')).toBe('을');
    expect(josa('검', '을/를')).toBe('을');
    expect(josa('지팡이', '을/를')).toBe('를');
  });

  it('판단할 수 없으면 양쪽을 모두 보여준다', () => {
    expect(josa('✦', '은/는')).toBe('은(는)');
  });
});

describe('w', () => {
  it('단어와 조사를 붙인다', () => {
    expect(w('고블린', '은/는')).toBe('고블린은');
    expect(w('드레이크', '이/가')).toBe('드레이크가');
  });
});

describe("'으로/로' 예외", () => {
  it('받침이 있으면 으로', () => {
    expect(josa('화상', '으로/로')).toBe('으로');
    expect(josa('중독', '으로/로')).toBe('으로');
  });

  it('받침이 없으면 로', () => {
    expect(josa('저주', '으로/로')).toBe('로');
  });

  it('ㄹ 받침은 로 (화살으로가 아니라 화살로)', () => {
    expect(josa('화살', '으로/로')).toBe('로');
    expect(josa('출혈', '으로/로')).toBe('로');
  });
});

describe('전투 로그에 조사 미처리가 남아 있지 않다', () => {
  it('모든 상태이상 이름이 조사와 붙는다', async () => {
    const { registerContent } = await import('../content/index.ts');
    const { registry } = await import('../core/registry.ts');
    registerContent({ force: true });
    for (const def of registry.effects.all()) {
      for (const pair of ['은/는', '이/가', '을/를', '으로/로'] as const) {
        expect(josa(def.name, pair)).not.toContain('(');
      }
    }
  });
});
