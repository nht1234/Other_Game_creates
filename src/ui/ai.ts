/**
 * 인물 대화에 쓰는 AI — Claude 아티팩트 안에서만 열린다.
 *
 * 아티팩트 페이지는 `window.claude.use('sample')` 로 Claude 에게 직접 물을 수 있다.
 * 열쇠(API 키)도 서버도 필요 없고, 보는 사람의 Claude 사용량으로 돈다.
 * 그 밖의 곳(npm run dev, 다른 호스팅)에서는 null 이 돌아오고, 인물은 준비된 대사로만 답한다.
 */

import type { PromptMessage } from '../core/chat.ts';

interface SampleResult {
  text: string;
  truncated?: boolean;
}
interface SampleOptions {
  onText?: (e: { text: string; delta: string }) => void;
  signal?: AbortSignal;
  modelTier?: 'quick' | 'default' | 'complex';
  cache?: boolean;
}
type Sample = (input: PromptMessage[], opts?: SampleOptions) => Promise<SampleResult>;

interface ClaudeHost {
  use(name: string): Promise<unknown>;
}

let pending: Promise<Sample | null> | null = null;

/** AI를 쓸 수 있으면 그 함수, 아니면 null. 한 번만 묻는다. */
export function getSample(): Promise<Sample | null> {
  if (pending) return pending;
  const host = (globalThis as { claude?: ClaudeHost }).claude;
  if (!host || typeof host.use !== 'function') {
    pending = Promise.resolve(null);
    return pending;
  }
  pending = host
    .use('sample')
    .then((s) => (typeof s === 'function' ? (s as Sample) : null))
    .catch(() => null);
  return pending;
}

export type AiError = 'not_granted' | 'rate_limited' | 'failed';

export function aiErrorOf(e: unknown): AiError {
  const code = (e as { code?: string } | null)?.code;
  if (code === 'not_granted') return 'not_granted';
  if (code === 'rate_limited') return 'rate_limited';
  return 'failed';
}

export const AI_ERROR_TEXT: Record<AiError, string> = {
  not_granted: 'AI 대화가 허용되지 않았어요. 허용하면 인물이 직접 대답해요.',
  rate_limited: '잠깐 숨 고르는 중이에요. 조금 뒤에 다시 보내 주세요.',
  failed: '대답을 받아 오지 못했어요. 다시 시도해 주세요.',
};

/**
 * 인물의 대답을 받아 온다. 글자가 들어올 때마다 onText 로 지금까지의 전체를 준다.
 * 실패하면 { error } — 부분 대답이 있으면 text 에 담긴다.
 */
export async function askCharacter(
  sample: Sample,
  prompt: PromptMessage[],
  onText: (text: string) => void,
  signal?: AbortSignal,
): Promise<{ text: string; error?: AiError }> {
  try {
    const res = await sample(prompt, {
      modelTier: 'default',
      cache: false,
      signal,
      onText: (e) => onText(e.text),
    });
    return { text: res.text };
  } catch (e) {
    const partial = (e as { text?: string } | null)?.text ?? '';
    return { text: partial, error: aiErrorOf(e) };
  }
}
