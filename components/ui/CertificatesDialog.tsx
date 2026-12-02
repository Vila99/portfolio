'use client';
import Image from 'next/image';
import { useId, useRef } from 'react';
import { certificates } from '@/content/certificates';

export function CertificatesDialog({
  triggerLabel,
  title,
  closeLabel,
}: {
  triggerLabel: string;
  title: string;
  closeLabel: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const close = () => ref.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={() => ref.current?.showModal()}
        className="inline-flex min-h-11 items-center text-accent hover:underline"
      >
        {triggerLabel}
      </button>
      <dialog
        ref={ref}
        aria-labelledby={titleId}
        onClick={(e) => {
          if (e.target === ref.current) close();
        }}
        className="m-auto w-[min(1000px,92vw)] max-h-[88dvh] rounded-xl border-2 border-border bg-bg p-0 text-fg backdrop:bg-black/80 [overscroll-behavior:contain]"
      >
        <div className="flex items-center justify-between border-b border-line px-6 py-4">
          <h3 id={titleId} className="text-xl font-medium">{title}</h3>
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
        <ul className="grid gap-6 p-6 sm:grid-cols-2">
          {certificates.map((c) => (
            <li key={c.image} className="flex flex-col gap-2">
              <Image
                src={c.image}
                alt={`${c.title} — ${c.issuer} ${c.year}`}
                width={1122}
                height={791}
                sizes="(min-width: 640px) 460px, 92vw"
                className="h-auto w-full rounded-lg"
              />
              <p className="text-sm">
                {c.title} <span className="font-mono text-xs text-muted">· {c.issuer} {c.year}</span>
              </p>
            </li>
          ))}
        </ul>
      </dialog>
    </>
  );
}
