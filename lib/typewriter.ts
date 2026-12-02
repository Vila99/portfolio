export type TypewriterState = { index: number; text: string; deleting: boolean; done: boolean };

export const initialTypewriterState: TypewriterState = { index: 0, text: '', deleting: false, done: false };

/** Returns the next state and how long to wait before applying it. */
export function step(state: TypewriterState, phrases: string[]): { next: TypewriterState; delay: number } {
  const target = phrases[state.index];
  const isLast = state.index === phrases.length - 1;

  if (!state.deleting) {
    if (state.text.length < target.length) {
      return { next: { ...state, text: target.slice(0, state.text.length + 1) }, delay: 90 };
    }
    if (isLast) return { next: { ...state, done: true }, delay: 0 };
    return { next: { ...state, deleting: true }, delay: 1000 };
  }
  if (state.text.length > 0) {
    return { next: { ...state, text: state.text.slice(0, -1) }, delay: 45 };
  }
  return { next: { index: state.index + 1, text: '', deleting: false, done: false }, delay: 200 };
}
