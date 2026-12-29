"use client";

import { trackCopy } from "@/utils/analytics";
import { useEffect, useState } from "react";

/** Copies a command; if the browser refuses, the button shows the command so it can be selected. */
export default function CopyButton({ text, label, name, className = "copy" }: { text: string; label: string; name?: string; className?: string }) {
  const [state, setState] = useState<"idle" | "copied" | "blocked">("idle");
  useEffect(() => {
    if (state !== "copied") return;
    const id = window.setTimeout(() => setState("idle"), 2000);
    return () => window.clearTimeout(id);
  }, [state]);

  if (state === "blocked") return <code className="copy-text">{text}</code>;
  return (
    <button
      type="button"
      className={className}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setState("copied");
          trackCopy(text);
        } catch {
          setState("blocked");
        }
      }}
    >
      <span aria-live="polite">{state === "copied" ? "Copied" : label}</span>
      {name && <span className="sr-only"> {name}</span>}
    </button>
  );
}
