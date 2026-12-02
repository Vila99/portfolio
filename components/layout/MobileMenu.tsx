'use client';
import { useEffect, useRef } from 'react';
import type { NavItem } from './NavLinks';

export function MobileMenu({
  items,
  locale,
  menuLabel,
  openLabel,
  closeLabel,
  children,
}: {
  items: NavItem[];
  locale: string;
  menuLabel: string;
  openLabel: string;
  closeLabel: string;
  children?: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => ref.current?.close();

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = () => ref.current?.close();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <>
      <button
        type="button"
        aria-label={openLabel}
        aria-haspopup="dialog"
        onClick={() => ref.current?.showModal()}
        className="flex size-11 items-center justify-center rounded-full border border-border text-fg"
      >
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M4 8h16M4 16h16" />
        </svg>
      </button>
      <dialog
        ref={ref}
        aria-label={menuLabel}
        onClick={(e) => {
          if (e.target === ref.current) close();
        }}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-bg p-0 text-fg backdrop:bg-bg/80 [overscroll-behavior:contain]"
      >
        <div className="flex h-full flex-col gap-10 px-5 py-4">
          <div className="flex justify-end">
            <button
              type="button"
              aria-label={closeLabel}
              onClick={close}
              className="flex size-11 items-center justify-center rounded-full border border-border"
            >
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
          <ul className="flex flex-col gap-2 text-3xl font-medium uppercase">
            {items.map((item) => (
              <li key={item.id}>
                <a href={`/${locale}#${item.id}`} onClick={close} className="flex min-h-14 items-center">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-auto flex items-center gap-3">{children}</div>
        </div>
      </dialog>
    </>
  );
}
