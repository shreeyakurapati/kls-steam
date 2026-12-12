"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";


interface Props {
  issueId: string;
  prev?: { slug: string; label: string };
  next?: { slug: string; label: string };
  index: number;
  total: number;
  current: string;
}

const TURN_KEY = "kls-turn";

/** Page-turning controls for an issue: buttons, a page menu, arrow keys and swipe. */
export function BookNav({ issueId, prev, next, index, total, current }: Props) {
  const router = useRouter();
  const href = (slug: string) => `/issues/${issueId}/${slug}`;
  const remember = (dir: "next" | "prev") => {
    try { sessionStorage.setItem(TURN_KEY, dir); } catch {}
  };

  // Page-turn animation for the page that just opened.
  useEffect(() => {
    const page = document.querySelector<HTMLElement>(".book-page");
    if (!page) return;
    let dir: string | null = null;
    try { dir = sessionStorage.getItem(TURN_KEY); sessionStorage.removeItem(TURN_KEY); } catch {}
    if (dir) {
      page.dataset.turn = dir;
      const done = () => { delete page.dataset.turn; };
      page.addEventListener("animationend", done, { once: true });
      // Move focus to the new page so screen reader and keyboard users start at the top of it.
      const h = page.querySelector<HTMLElement>("h1, h2");
      if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
    }
  }, [current]);

  // Left and right arrow keys turn pages, unless the reader is typing.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const t = e.target as HTMLElement;
      if (t.closest("input, textarea, select, [contenteditable=true]")) return;
      if (e.key === "ArrowRight" && next) { remember("next"); router.push(href(next.slug)); }
      if (e.key === "ArrowLeft" && prev) { remember("prev"); router.push(href(prev.slug)); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  });

  // Swipe left or right on a touch screen.
  useEffect(() => {
    const page = document.querySelector<HTMLElement>(".book-page");
    if (!page) return;
    let sx = 0, sy = 0, touch = false;
    const down = (e: PointerEvent) => { touch = e.pointerType === "touch"; sx = e.clientX; sy = e.clientY; };
    const up = (e: PointerEvent) => {
      if (!touch) return;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.abs(dx) < 70 || Math.abs(dy) > 50) return;
      if (dx < 0 && next) { remember("next"); router.push(href(next.slug)); }
      if (dx > 0 && prev) { remember("prev"); router.push(href(prev.slug)); }
    };
    page.addEventListener("pointerdown", down);
    page.addEventListener("pointerup", up);
    return () => { page.removeEventListener("pointerdown", down); page.removeEventListener("pointerup", up); };
  });

  return (
    <>
      <nav className="book-nav" aria-label="Turn the page">
        {prev ? (
          <Link className="turn prev" href={href(prev.slug)} rel="prev" onClick={() => remember("prev")}>
            <span className="dir"><span aria-hidden="true">&larr;</span> Previous page</span>
            <span className="t">{prev.label}</span>
          </Link>
        ) : (
          <Link className="turn prev" href="/">
            <span className="dir"><span aria-hidden="true">&larr;</span> Back to</span>
            <span className="t">All issues</span>
          </Link>
        )}
        <p className="where">
          Page {index + 1} of {total}
          <span className="kbd-hint">Tip: use the &larr; and &rarr; keys, or swipe</span>
        </p>
        {next ? (
          <Link className="turn next" href={href(next.slug)} rel="next" onClick={() => remember("next")}>
            <span className="dir">Next page <span aria-hidden="true">&rarr;</span></span>
            <span className="t">{next.label}</span>
          </Link>
        ) : (
          <Link className="turn next" href="/">
            <span className="dir">Close the issue <span aria-hidden="true">&rarr;</span></span>
            <span className="t">All issues</span>
          </Link>
        )}
      </nav>
    </>
  );
}

/** A disclosure listing every page of the issue. */
export function PagesMenu({ issueId, pages, current }: { issueId: string; pages: { slug: string; label: string }[]; current: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const href = (slug: string) => `/issues/${issueId}/${slug}`;
  useEffect(() => setMenuOpen(false), [current]);
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setMenuOpen(false); menuBtn.current?.focus(); } };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <div className="book-pages-menu">
        <button
          ref={menuBtn}
          type="button"
          className="btn btn-outline"
          aria-expanded={menuOpen}
          aria-controls="pages-list"
          onClick={() => setMenuOpen((o) => !o)}
        >
          All pages
        </button>
        <ol id="pages-list" className="pages-list" hidden={!menuOpen}>
          {pages.map((p, i) => (
            <li key={p.slug}>
              <Link href={href(p.slug)} aria-current={p.slug === current ? "page" : undefined}>
                <span className="pg" aria-hidden="true">{i + 1}</span> {p.label}
              </Link>
            </li>
          ))}
        </ol>
    </div>
  );
}
