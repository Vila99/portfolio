import { describe, it, expect } from 'vitest';
import { initialTypewriterState, step, type TypewriterState } from '@/lib/typewriter';

function run(phrases: string[]) {
  const frames: string[] = [];
  let state: TypewriterState = initialTypewriterState;
  for (let i = 0; i < 200 && !state.done; i++) {
    state = step(state, phrases).next;
    frames.push(state.text);
  }
  return { frames, state };
}

describe('typewriter step', () => {
  it('types, deletes and ends on the last phrase', () => {
    const { frames, state } = run(['Hi!', 'Yo']);
    expect(frames.slice(0, 3)).toEqual(['H', 'Hi', 'Hi!']);
    expect(frames).toContain('');
    expect(state.done).toBe(true);
    expect(state.text).toBe('Yo');
  });

  it('pauses 1000ms before deleting', () => {
    const typed: TypewriterState = { index: 0, text: 'Hi!', deleting: false, done: false };
    expect(step(typed, ['Hi!', 'Yo']).delay).toBe(1000);
  });
});
