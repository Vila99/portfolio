'use client';
import { useEffect, useState } from 'react';
import { initialTypewriterState, step, type TypewriterState } from '@/lib/typewriter';

// Typing and the blinking caret move nothing on screen, so they also run with
// prefers-reduced-motion; only displacement animations are disabled (globals.css).
export function Typewriter({ phrases }: { phrases: string[] }) {
  const [state, setState] = useState<TypewriterState>(initialTypewriterState);

  useEffect(() => {
    if (state.done) return;
    const { next, delay } = step(state, phrases);
    const timer = setTimeout(() => setState(next), delay);
    return () => clearTimeout(timer);
  }, [state, phrases]);

  return (
    <span aria-hidden="true" data-testid="typewriter">
      {state.text}
      <span className="caret" />
    </span>
  );
}
