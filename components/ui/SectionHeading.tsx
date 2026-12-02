export function SectionHeading({ index, title, id }: { index: number; title: string; id?: string }) {
  return (
    <div>
      <p className="mb-3 font-mono text-[13px] text-accent">{`// ${String(index).padStart(2, '0')}`}</p>
      <h2 id={id} className="h2-tag text-[clamp(32px,4vw,44px)] font-medium tracking-[-0.01em]">{title}</h2>
    </div>
  );
}
