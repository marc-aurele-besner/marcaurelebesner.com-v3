"use client";

import { usePathname } from "next/navigation";
import { DEFAULT_SECTIONS, navItems, type SectionId } from "@/config/site";
import { useActiveSection } from "./useActiveSection";

const NO_SECTIONS: readonly SectionId[] = [];
const HERO_ID = "hero";
// The resources chapter mixes notes and packages, so it is observed but lights no nav item.
const RESOURCES_ID = "resources";
const HOME_SECTIONS: readonly string[] = [HERO_ID, ...DEFAULT_SECTIONS, RESOURCES_ID];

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
  return navItems.find((item) => item.id === segment)?.id ?? null;
}

/**
 * The nav item to mark as current: scroll position on the home page,
 * the route on every other page.
 */
export function useCurrentNavId(): SectionId | null {
  const pathname = usePathname();
  const isHome = pathname === "/";
  // Only observe sections on the home page so inner pages don't report a stale section.
  // The hero is observed too, so nothing is highlighted before the first section.
  const { activeId } = useActiveSection(isHome ? HOME_SECTIONS : NO_SECTIONS);
  if (!isHome) return navIdForPath(pathname);
  return DEFAULT_SECTIONS.find((id) => id === activeId) ?? null;
}
