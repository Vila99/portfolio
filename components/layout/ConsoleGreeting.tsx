'use client';
import { useEffect } from 'react';
import { site } from '@/content/site';

let greeted = false;

export function ConsoleGreeting({ greeting }: { greeting: string }) {
  useEffect(() => {
    if (greeted || process.env.NODE_ENV !== 'production') return;
    greeted = true;
    console.log(
      `%c./GV2027\n%c><(((°>  ${greeting} → ${site.repo}`,
      'font: 600 20px monospace; color: #c4a7e7',
      'font: 12px monospace; color: #ededed',
    );
  }, [greeting]);
  return null;
}
