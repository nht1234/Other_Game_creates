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
