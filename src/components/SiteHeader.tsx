"use client";

import { navItems, siteConfig } from "@/config/site";
import { useCurrentNavId } from "@/hooks/useCurrentNavId";
import { trackNavigation, trackThemeChange } from "@/utils/analytics";
import { useTheme } from "next-themes";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import SiteMenu from "./SiteMenu";
import SiteSearch from "./SiteSearch";

const clockFormat = new Intl.DateTimeFormat("en-CA", {
  timeZone: siteConfig.timeZone,
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

function useMontrealClock(): string | null {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const tick = () => setTime(clockFormat.format(new Date()));
    tick();
    const id = window.setInterval(tick, 20000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}

export function ThemeSwitch() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const dark = mounted && resolvedTheme === "dark";
  return (
    <button
      type="button"
      className="theme-switch"
      aria-pressed={dark}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      onClick={() => {
        const next = dark ? "light" : "dark";
        setTheme(next);
        trackThemeChange(next);
      }}
    >
      <span className="lbl">{dark ? "Light" : "Dark"}</span>
      <span className="sw" aria-hidden="true" />
    </button>
  );
}

export default function SiteHeader() {
  const pathname = usePathname();
  const activeId = useCurrentNavId();
  const time = useMontrealClock();
  // on the home page the highlight follows the scroll; the links lead elsewhere, so none is "current"
  const current = (id: string, href: string) => (pathname === "/" || activeId !== id ? undefined : pathname === href ? "page" : "location");

  return (
    <header className="site-header band">
      <div className="wrap">
        <Link className="name" href="/">
          {siteConfig.name}
        </Link>
        <nav aria-label="Primary">
          {navItems.map((item) => (
            <Link
              key={item.id}
              className={`u${activeId === item.id ? " on" : ""}`}
              href={item.href}
              aria-current={current(item.id, item.href)}
              onClick={() => trackNavigation(item.id)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hr">
          <SiteSearch />
          <span className="time" suppressHydrationWarning>
            {siteConfig.city}
            {time ? ` ${time}` : ""}
          </span>
          <ThemeSwitch />
          <SiteMenu activeId={activeId} />
        </div>
      </div>
    </header>
  );
}
