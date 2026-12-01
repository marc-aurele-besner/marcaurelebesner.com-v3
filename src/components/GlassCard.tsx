import { ReactNode } from "react";

/** Plain bordered panel in the monochrome palette (kept under its old name for the inner pages). */
export default function GlassCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={
        "relative rounded border border-[var(--line)] bg-[var(--bg)] transition-colors duration-300 hover:border-[var(--muted)] " +
        className
      }
    >
      {children}
    </div>
  );
}
