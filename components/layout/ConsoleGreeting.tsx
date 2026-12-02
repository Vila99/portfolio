'use client';
import { useEffect } from 'react';
import { site } from '@/content/site';

let greeted = false;

export function ConsoleGreeting() {
  useEffect(() => {
    if (greeted || process.env.NODE_ENV !== 'production') return;
    greeted = true;
    console.log(
      `%c./GV2027\n%c><(((°>  ¿Curioseando el código? → ${site.repo}`,
      'font: 600 20px monospace; color: #c4a7e7',
      'font: 12px monospace; color: #ededed',
    );
  }, []);
  return null;
}
