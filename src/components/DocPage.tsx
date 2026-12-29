import Breadcrumbs, { type BreadcrumbEntry } from "@/components/Breadcrumbs";
import CopyButton from "@/components/CopyButton";
import InlineText from "@/components/InlineText";
import Link from "next/link";
import type { ReactNode } from "react";

/** Shared frame for the pages below the home page. */
export function DocPage({
  trail,
  title,
  intro,
  meta,
  children,
}: {
  trail: ReadonlyArray<BreadcrumbEntry>;
  title: string;
  intro: string;
  meta?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="wrap doc">
      <Breadcrumbs items={trail} className="doc-trail" />
      <h1>{title}</h1>
      <p className="doc-intro"><InlineText text={intro} /></p>
      {meta && <p className="doc-meta">{meta}</p>}
      {children}
    </div>
  );
}

export function DocSection({
  id,
  heading,
  children,
}: {
  id?: string;
  heading: string;
  children: ReactNode;
}) {
  return (
    <section className="doc-section" id={id}>
      <h2>{heading}</h2>
      <div className="doc-body">{children}</div>
    </section>
  );
}

export interface DocLink {
  href: string;
  label: string;
  text?: string;
  /** Short detail after the label, such as a version. */
  note?: string;
  /** Command offered by a copy button. */
  copy?: string;
}

/** A list of links, each with a line on why it is relevant. */
export function DocLinks({ links }: { links: ReadonlyArray<DocLink> }) {
  return (
    <ul className="doc-links">
      {links.map(({ href, label, text, note, copy }) => (
        <li key={href}>
          {href.startsWith("/") ? (
            <Link href={href}>{label}</Link>
          ) : (
            <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
          )}
          {note && <small>{note}</small>}
          {copy && <CopyButton text={copy} label="Copy install" name={label} />}
          {text && <p>{text}</p>}
        </li>
      ))}
    </ul>
  );
}
