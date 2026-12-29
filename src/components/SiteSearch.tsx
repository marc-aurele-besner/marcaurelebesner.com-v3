"use client";

import { trackSearchOpen, trackSearchResult } from "@/utils/analytics";
import { searchEntries } from "@/utils/search";
import type { SearchEntry } from "@/utils/siteSearch";
import Link from "next/link";
import { type KeyboardEvent, useCallback, useEffect, useRef, useState } from "react";

const SHOWN = 24;
const isTyping = (target: EventTarget | null) =>
  target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));

/** Search button and dialog for the whole site. Opens with a click, "/" or Cmd/Ctrl+K. */
export default function SiteSearch() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [entries, setEntries] = useState<SearchEntry[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState("");

  // the index is only fetched the first time someone searches
  const load = useCallback(async () => {
    setFailed(false);
    try {
      const response = await fetch("/search-index.json");
      if (!response.ok) throw new Error(String(response.status));
      setEntries(await response.json());
    } catch {
      setFailed(true);
    }
  }, []);

  const open = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    setQuery("");
    dialog.showModal();
    trackSearchOpen();
    if (!entries) void load();
  }, [entries, load]);

  useEffect(() => {
    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      const shortcut = e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey) && !e.shiftKey && !e.altKey;
      const slash = e.key === "/" && !e.metaKey && !e.ctrlKey && !e.altKey && !isTyping(e.target);
      if (!shortcut && !slash) return;
      // another dialog (the phone menu) keeps the keyboard while it is open
      if (document.querySelector("dialog[open]")) return;
      e.preventDefault();
      open();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const close = () => dialogRef.current?.close();
  const hits = searchEntries(entries ?? [], query);

  // arrows walk through the field and the results
  const onArrow = (e: KeyboardEvent<HTMLDialogElement>) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    const stops = [...e.currentTarget.querySelectorAll<HTMLElement>("input, .search-hits a")];
    const next = stops[stops.indexOf(document.activeElement as HTMLElement) + (e.key === "ArrowDown" ? 1 : -1)];
    if (!next) return;
    e.preventDefault();
    next.focus();
  };

  return (
    <>
      <button type="button" className="find" onClick={open} aria-keyshortcuts="/ Meta+K Control+K">
        Search <kbd aria-hidden="true">/</kbd>
      </button>
      <dialog
        ref={dialogRef}
        className="search"
        aria-label="Search the site"
        onKeyDown={onArrow}
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        <div className="search-in">
          <form
            role="search"
            className="search-bar"
            onSubmit={(e) => {
              e.preventDefault();
              dialogRef.current?.querySelector<HTMLAnchorElement>(".search-hits a")?.click();
            }}
          >
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search projects, notes, packages and roles"
              placeholder="Try multisig, MCP or indexer"
              autoComplete="off"
              autoFocus
            />
            <button type="button" onClick={close}>
              Close
            </button>
          </form>
          <p className="search-status" role="status">
            {failed
              ? "Search did not load."
              : !entries
                ? "Loading…"
                : hits.length === 0
                  ? `Nothing matches “${query}”. Try a product name or a language.`
                  : `${hits.length} result${hits.length > 1 ? "s" : ""}${hits.length > SHOWN ? `, first ${SHOWN} shown` : ""}`}
          </p>
          {failed && (
            <button type="button" className="btn alt" onClick={load}>
              Try again
            </button>
          )}
          <ul className="search-hits">
            {hits.slice(0, SHOWN).map((hit) => {
              const inner = (
                <>
                  <small>{hit.kind}</small>
                  <span>{hit.title}</span>
                </>
              );
              const onClick = () => {
                trackSearchResult(hit.kind, hit.title);
                close();
              };
              return (
                <li key={`${hit.kind} ${hit.title}`}>
                  {hit.href.startsWith("/") ? (
                    <Link href={hit.href} prefetch={false} onClick={onClick}>
                      {inner}
                    </Link>
                  ) : (
                    <a href={hit.href} target="_blank" rel="noopener noreferrer" onClick={onClick}>
                      {inner}
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </dialog>
    </>
  );
}
