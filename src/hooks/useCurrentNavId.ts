"use client";

import { usePathname } from "next/navigation";
import { DEFAULT_SECTIONS, type SectionId } from "@/config/site";
import { useActiveSection } from "./useActiveSection";

const NO_SECTIONS: readonly SectionId[] = [];
const HERO_ID = "stage";
const HOME_SECTIONS: readonly string[] = [HERO_ID, ...DEFAULT_SECTIONS];

// Routes whose first segment differs from the nav id they belong to.
const ROUTE_ALIASES: Record<string, SectionId> = { projects: "work" };

/**
 * Maps a pathname to the nav item it belongs to.
 * `/projects/foo` → "work". Unknown routes (404) → null, so nothing is highlighted.
 */
export function navIdForPath(pathname: string | null): SectionId | null {
  if (!pathname) return null;
  const segment = pathname.split("/").filter(Boolean)[0];
  if (!segment) return null;
  if (ROUTE_ALIASES[segment]) return ROUTE_ALIASES[segment];
  return (DEFAULT_SECTIONS as readonly string[]).includes(segment) ? (segment as SectionId) : null;
}

/**
 * The nav item to mark as current: scroll position on the home page,
 * the route on every other page.
 */
export function useCurrentNavId(): SectionId | null {
  const pathname = usePathname();
  const isHome = pathname === "/";
  // Only observe sections on the home page so inner pages don't report a stale section.
  // The hero ("stage") is observed too, so nothing is highlighted before the first section.
  const { activeId } = useActiveSection(isHome ? HOME_SECTIONS : NO_SECTIONS);
  if (!isHome) return navIdForPath(pathname);
  return activeId && activeId !== HERO_ID ? (activeId as SectionId) : null;
}
