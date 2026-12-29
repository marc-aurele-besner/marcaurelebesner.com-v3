"use client";

import { navItems } from "@/config/site";
import { trackNavigation } from "@/utils/analytics";
import Link from "next/link";
import { useRef } from "react";

const items = [{ href: "/", label: "Home", id: "home" }, ...navItems, { href: "/about", label: "About", id: "about" }];

/** Full-width menu for screens too narrow for the header nav. */
export default function SiteMenu({ activeId }: { activeId: string | null }) {
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => ref.current?.close();
  return (
    <>
      <button type="button" className="menu-btn" onClick={() => ref.current?.showModal()}>
        Menu
      </button>
      <dialog ref={ref} className="menu" aria-label="Menu" onClick={(e) => e.target === e.currentTarget && close()}>
        <div className="menu-in">
          <button type="button" onClick={close}>
            Close
          </button>
          <nav aria-label="Menu">
            {items.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                aria-current={activeId === item.id ? "true" : undefined}
                onClick={() => {
                  trackNavigation(item.id);
                  close();
                }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </dialog>
    </>
  );
}
