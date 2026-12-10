export default function Badge({ text }: { text: string }) {
  return (
    <span className="inline-block rounded border border-[var(--line)] px-1.5 text-xs text-[var(--muted)]">
      {text}
    </span>
  );
}
