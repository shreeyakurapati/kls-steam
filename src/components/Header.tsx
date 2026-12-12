"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { usePref } from "./Prefs";
import { MenuIcon, MoonIcon, PauseIcon, PlayIcon, SunIcon } from "./Icons";

const links = [
  { href: "/", label: "Home" },
  { href: "/issue", label: "The Issue" },
  { href: "/cover", label: "The Cover" },
  { href: "/editors", label: "Editors" },
  { href: "/contributors", label: "Contributors" },
  { href: "/about", label: "About" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = usePref("theme");
  const [motion, setMotion] = usePref("motion");
  const menuBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuBtn.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const isCurrent = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/") ||
      (href === "/issue" && pathname.startsWith("/read"));

  const night = theme === "night";
  const moving = motion === "on";

  return (
    <header className="site-header">
      <div className="container bar">
        <Link href="/" className="brand">
          <span className="brand-mark" aria-hidden="true" />
          <span className="visually-hidden">KLS STEAM, home</span>
          <small aria-hidden="true">Issue 1 · Winter 2026</small>
        </Link>
        <nav className="nav" aria-label="Main">
          <ul id="main-menu" className={open ? "open" : undefined}>
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} aria-current={isCurrent(l.href) ? "page" : undefined}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="tools">
          <button
            type="button"
            className="icon-btn"
            aria-pressed={night}
            onClick={() => setTheme(night ? "dawn" : "night")}
            title={night ? "Switch to light (dawn) theme" : "Switch to dark (night) theme"}
          >
            {night ? <SunIcon /> : <MoonIcon />}
            <span className="visually-hidden">Night mode</span>
          </button>
          <button
            type="button"
            className="icon-btn"
            aria-pressed={!moving}
            onClick={() => setMotion(moving ? "off" : "on")}
            title={moving ? "Pause animations" : "Play animations"}
          >
            {moving ? <PauseIcon /> : <PlayIcon />}
            <span className="visually-hidden">Pause animations</span>
          </button>
          <button
            ref={menuBtn}
            type="button"
            className="icon-btn menu-toggle"
            aria-expanded={open}
            aria-controls="main-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <MenuIcon />
            <span className="visually-hidden">Menu</span>
          </button>
        </div>
      </div>
    </header>
  );
}
