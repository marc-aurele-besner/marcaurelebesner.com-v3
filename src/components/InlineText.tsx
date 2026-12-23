import Link from "next/link";
import { Fragment } from "react";

const TOKEN = /(`[^`]+`|\[[^\]]+\]\([^)\s]+\))/;

/** Renders the inline Markdown used in config copy: `code` and [links](href). */
export default function InlineText({ text }: { text: string }) {
  return (
    <>
      {text.split(TOKEN).map((part, index) => {
        if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
          return <code key={index}>{part.slice(1, -1)}</code>;
        }
        const link = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(part);
        if (!link) return <Fragment key={index}>{part}</Fragment>;
        const [, label, href] = link;
        return href.startsWith("/") ? (
          <Link key={index} href={href}>{label}</Link>
        ) : (
          <a key={index} href={href} target="_blank" rel="noopener noreferrer">{label}</a>
        );
      })}
    </>
  );
}
