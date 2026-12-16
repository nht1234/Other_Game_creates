/**
 * 한국어 조사 처리.
 *
 * 로그 문장을 "고블린 은(는)" 처럼 두는 대신 받침을 보고 알맞은 조사를 고른다.
 * 이름에 영문/숫자가 섞여도 발음 기준으로 판정한다.
 */

type JosaPair = [withBatchim: string, withoutBatchim: string];

const PAIRS: Record<string, JosaPair> = {
  '은/는': ['은', '는'],
  '이/가': ['이', '가'],
  '을/를': ['을', '를'],
  '과/와': ['과', '와'],
  '으로/로': ['으로', '로'],
  '아/야': ['아', '야'],
  '이란/란': ['이란', '란'],
  '이다/다': ['이다', '다'],
};

/** 영문 알파벳·숫자의 한국어 발음 기준 받침 유무 */
const LATIN_BATCHIM: Record<string, boolean> = {
  // 끝소리에 받침이 있는 알파벳 (엘, 엠, 엔, 빌 등)
  l: true, m: true, n: true, r: true, g: true, b: true, k: true, p: true, t: true,
  c: false, d: false, e: false, f: true, h: false, i: false, j: false, o: false,
  q: false, s: true, u: false, v: false, w: false, x: true, y: false, z: true,
  a: false,
  // 숫자: 0(영) 1(일) 3(삼) 6(육) 7(칠) 8(팔) 에 받침
  '0': true, '1': true, '3': true, '6': true, '7': true, '8': true,
  '2': false, '4': false, '5': false, '9': false,
};

/** 마지막 글자의 종성 코드(0~27). 한글이 아니면 null. */
function finalJamo(word: string): number | null {
  const trimmed = word.trim();
  if (trimmed.length === 0) return null;
  const code = trimmed.charCodeAt(trimmed.length - 1);
  if (code < 0xac00 || code > 0xd7a3) return null;
  return (code - 0xac00) % 28;
}

/** ㄹ 받침 — '으로/로' 가 '로' 를 쓰는 예외 */
const JONG_RIEUL = 8;

/** 마지막 글자에 받침이 있는지 판정한다. 판단 불가면 null. */
export function hasBatchim(word: string): boolean | null {
  const trimmed = word.trim();
  if (trimmed.length === 0) return null;
  const last = trimmed[trimmed.length - 1] as string;
  const code = last.charCodeAt(0);

  // 한글 완성형 가(0xAC00) ~ 힣(0xD7A3)
  if (code >= 0xac00 && code <= 0xd7a3) {
    return (code - 0xac00) % 28 !== 0;
  }
  const latin = LATIN_BATCHIM[last.toLowerCase()];
  if (latin !== undefined) return latin;
  return null;
}

/**
 * 단어에 맞는 조사를 고른다.
 *
 *   josa('고블린', '은/는')  // '은'
 *   josa('슬라임', '이/가')  // '이'
 *   josa('포션', '을/를')    // '을'
 */
export function josa(word: string, pair: keyof typeof PAIRS | JosaPair): string {
  const [withB, withoutB] = Array.isArray(pair) ? pair : (PAIRS[pair] ?? ['', '']);
  // '으로/로' 만은 ㄹ 받침이 예외다. '화살으로'가 아니라 '화살로'.
  if (withB === '으로' && finalJamo(word) === JONG_RIEUL) return withoutB;
  const batchim = hasBatchim(word);
  if (batchim === null) return `${withB}(${withoutB})`;
  return batchim ? withB : withoutB;
}

/** 단어 + 조사를 붙여서 돌려준다. `w('고블린', '은/는')` → '고블린은' */
export function w(word: string, pair: keyof typeof PAIRS | JosaPair): string {
  return `${word}${josa(word, pair)}`;
}
