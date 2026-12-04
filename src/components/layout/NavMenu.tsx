"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ContactLink } from "@/components/ui/ContactLink";
import { Icon } from "@/components/ui/Icon";
import { NAV } from "@/data/site";
import type { NavKey } from "@/types";

/** Mobile menu toggle and the navigation links; `current` marks the active link. */
export function NavMenu({ current }: { current: NavKey | null }) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggleRef.current?.focus();
      }
    }
    function handleClick(event: MouseEvent) {
      const target = event.target;
      if (!open || !(target instanceof Node)) return;
      if (!menuRef.current?.contains(target) && !toggleRef.current?.contains(target)) setOpen(false);
    }
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("click", handleClick);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("click", handleClick);
    };
  }, [open]);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 900px)");
    function handleChange(event: MediaQueryListEvent) {
      if (event.matches) setOpen(false);
    }
    query.addEventListener("change", handleChange);
    return () => query.removeEventListener("change", handleChange);
  }, []);

  function close() {
    setOpen(false);
  }

  return (
    <>
      <button
        ref={toggleRef}
        className="nav-toggle"
        type="button"
        aria-expanded={open}
        aria-controls="nav-menu"
        aria-label={open ? "Đóng menu" : "Mở menu"}
        onClick={() => setOpen(!open)}
      >
        <Icon name="menu" className="i i-open" />
        <Icon name="close" className="i i-close" />
      </button>
      <div ref={menuRef} className={open ? "nav-menu is-open" : "nav-menu"} id="nav-menu">
        <ul className="nav-links">
          {NAV.map((item) => (
            <li key={item.key}>
              <Link href={item.href} aria-current={item.key === current ? "page" : undefined} onClick={close}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <ContactLink kind="zalo" className="btn btn-primary btn-sm nav-cta" onClick={close}>
          <Icon name="zalo" />Nhắn Zalo
        </ContactLink>
      </div>
    </>
  );
}
