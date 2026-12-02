export function Chip({ children }: { children: React.ReactNode }) {
  return (
    <li className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 font-mono text-xs">
      {children}
    </li>
  );
}
