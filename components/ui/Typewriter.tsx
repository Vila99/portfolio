'use client';
import { useEffect, useState } from 'react';
import { initialTypewriterState, step, type TypewriterState } from '@/lib/typewriter';
import { useReducedMotion } from '@/lib/use-reduced-motion';

export function Typewriter({ phrases }: { phrases: string[] }) {
  const reduced = useReducedMotion();
  const [state, setState] = useState<TypewriterState>(initialTypewriterState);

  useEffect(() => {
    if (reduced || state.done) return;
    const { next, delay } = step(state, phrases);
    const timer = setTimeout(() => setState(next), delay);
    return () => clearTimeout(timer);
  }, [state, reduced, phrases]);

  const text = reduced ? phrases[phrases.length - 1] : state.text;
  return (
    <span aria-hidden="true" data-testid="typewriter">
      {text}
      <span className="caret" />
    </span>
  );
}
