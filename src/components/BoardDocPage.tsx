import Breadcrumbs from "@/components/Breadcrumbs";
import GlassCard from "@/components/GlassCard";
import type { ReactNode } from "react";

/** Shared shell of the short public pages for the Board app (home page, privacy policy, terms). */
export default function BoardDocPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <main className="wrap" style={{ paddingTop: "8rem", paddingBottom: "6rem" }}>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Board", href: title === "Board" ? undefined : "/board" }, ...(title === "Board" ? [] : [{ label: title }])]} />
      <h1>{title}</h1>
      <p className="muted">Last updated {updated}</p>
      <GlassCard className="p-6">
        <div className="space-y-4">{children}</div>
      </GlassCard>
    </main>
  );
}
