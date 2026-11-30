"use client";

import { usePathname } from "next/navigation";
import { DEFAULT_SECTIONS, type SectionId } from "@/config/site";
import { useActiveSection } from "./useActiveSection";

const NO_SECTIONS: readonly SectionId[] = [];

/**
 * Maps a pathname to the nav item it belongs to.
 * `/projects/foo` → "projects". Unknown routes (404) → null, so nothing is highlighted.
 */
export function navIdForPath(pathname: string | null): SectionId | null {
  if (!pathname) return null;
  const segment = pathname.split("/").filter(Boolean)[0];
  if (!segment) return null;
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
  const { activeId } = useActiveSection(isHome ? DEFAULT_SECTIONS : NO_SECTIONS);
  return isHome ? ((activeId as SectionId) || null) : navIdForPath(pathname);
}
