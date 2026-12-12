"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { usePref } from "./Prefs";

export interface FlipPage {
  label: string;
  content: ReactNode;
  tone?: "paper" | "navy" | "cover";
  /** The matching page in the plain text view. */
  textHref?: string;
}

const FLIP_MS = 900;

function useWide() {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia("(min-width: 900px)");
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia("(min-width: 900px)").matches,
    () => true,
  );
}

function pageFromHash(total: number) {
  const m = /^#page-(\d+)$/.exec(window.location.hash);
  if (!m) return null;
  const n = Number(m[1]);
  return n >= 1 && n <= total ? n - 1 : null;
}

/** A flip book of real HTML pages. Two-page spreads on wide screens, one page at a time on narrow ones.
 *  Pages that are not showing are inert, so keyboard and screen reader users only meet the open pages. */
export function FlipBook({ pages, title }: { pages: FlipPage[]; title: string }) {
  const total = pages.length;
  const leaves = Math.ceil(total / 2);
  const wide = useWide();
  const [motion] = usePref("motion");
  const animate = motion === "on";
  const [p, setP] = useState(0); // current page, 0-based
  const [flipping, setFlipping] = useState<number | null>(null); // leaf in motion (spread mode)
  const [single, setSingle] = useState<{ from: number; dir: "next" | "prev" } | null>(null); // single-page mode animation
  const timer = useRef<number | undefined>(undefined);
  const statusId = useId();
  const [zoomed, setZoomed] = useState(false);

  // Spread k shows pages 2k-1 (left) and 2k (right).
  const spread = Math.floor((p + 1) / 2);
  const visible = wide ? [2 * spread - 1, 2 * spread].filter((i) => i >= 0 && i < total) : [p];

  const go = useCallback(
    (target: number) => {
      target = Math.max(0, Math.min(total - 1, target));
      if (wide) {
        const from = Math.floor((p + 1) / 2);
        const to = Math.floor((target + 1) / 2);
        if (from === to) { setP(target); return; }
        if (animate) {
          // The leaf that turns: going forward it's the first unturned leaf, going back the last turned one.
          setFlipping(to > from ? from : from - 1);
          window.clearTimeout(timer.current);
          timer.current = window.setTimeout(() => setFlipping(null), FLIP_MS);
        }
      } else if (target !== p) {
        const book = document.querySelector(".flipbook");
        if (book && book.getBoundingClientRect().top < 0) book.scrollIntoView({ block: "start", behavior: animate ? "smooth" : "auto" });
      }
      if (!wide && target !== p && animate) {
        setSingle({ from: p, dir: target > p ? "next" : "prev" });
        window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => setSingle(null), FLIP_MS);
      }
      setP(target);
    },
    [p, total, wide, animate],
  );

  const step = wide ? 2 : 1;
  const next = useCallback(() => go(wide ? 2 * (spread + 1) - 1 : p + 1), [go, wide, spread, p]);
  const prev = useCallback(() => go(wide ? Math.max(0, 2 * (spread - 1)) : p - 1), [go, wide, spread, p]);
  const atStart = wide ? spread === 0 : p === 0;
  const atEnd = wide ? spread === leaves : p === total - 1;
  void step;

  // Open the page named in the address (#page-8), and follow links inside the book.
  useEffect(() => {
    const fromHash = () => {
      const t = pageFromHash(total);
      if (t !== null) go(t);
    };
    const t = pageFromHash(total);
    if (t !== null) setP(t);
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [total, wide, animate]);

  useEffect(() => {
    const shown = visible.length ? visible[visible.length - 1] : p;
    const hash = `#page-${(wide ? (visible[0] ?? p) : p) + 1}`;
    if (window.location.hash !== hash && !(p === 0 && !window.location.hash)) {
      history.replaceState(null, "", hash);
    }
    void shown;
  }, [p, wide, visible]);

  // Arrow keys turn pages, Home and End jump to the covers, unless the reader is typing.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      const t = e.target as HTMLElement;
      if (t.closest("input, textarea, select, [contenteditable=true]")) return;
      if (e.key === "ArrowRight" && !atEnd) { e.preventDefault(); next(); }
      else if (e.key === "ArrowLeft" && !atStart) { e.preventDefault(); prev(); }
      else if (e.key === "Home" && t.closest(".flipbook-wrap")) { e.preventDefault(); go(0); }
      else if (e.key === "End" && t.closest(".flipbook-wrap")) { e.preventDefault(); go(total - 1); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [next, prev, go, atEnd, atStart, total]);

  // Swipe on touch screens.
  const swipe = useRef({ x: 0, y: 0, touch: false });
  const onPointerDown = (e: React.PointerEvent) => {
    swipe.current = { x: e.clientX, y: e.clientY, touch: e.pointerType === "touch" };
  };
  const onPointerUp = (e: React.PointerEvent) => {
    if (!swipe.current.touch) return;
    const dx = e.clientX - swipe.current.x, dy = e.clientY - swipe.current.y;
    if (Math.abs(dx) > 60 && Math.abs(dy) < 60) (dx < 0 ? !atEnd && next() : !atStart && prev());
  };

  // Clicking the paper of the left or right page turns it (links and buttons on the page still work).
  const onPageClick = (side: "left" | "right") => (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest("a, button, input, textarea, select, label")) return;
    if (window.getSelection()?.toString()) return;
    if (side === "right" && !atEnd) next();
    if (side === "left" && !atStart) prev();
  };

  const face = (i: number, side: "front" | "back") => {
    const pg = pages[i];
    if (!pg) return <div className={`face ${side} tone-paper`} aria-hidden="true" />;
    const shown = visible.includes(i);
    return (
      <div
        className={`face ${side} tone-${pg.tone ?? "paper"}`}
        inert={!shown}
        aria-hidden={!shown}
        role="group"
        aria-roledescription="page"
        aria-label={`Page ${i + 1}: ${pg.label}`}
        onClick={onPageClick(side === "front" ? "right" : "left")}
      >
        <div className="page-inner" tabIndex={!wide && shown ? 0 : undefined}>{pg.content}</div>
        {i > 0 && side === "front" && <span className="curl" aria-hidden="true" />}
      </div>
    );
  };

  const statusText = wide
    ? visible.length === 2
      ? `Pages ${visible[0] + 1} and ${visible[1] + 1} of ${total}: ${pages[visible[0]].label}, ${pages[visible[1]].label}`
      : `Page ${visible[0] + 1} of ${total}: ${pages[visible[0]].label}`
    : `Page ${p + 1} of ${total}: ${pages[p].label}`;
  const textHref = [...visible].reverse().map((i) => pages[i]?.textHref).find(Boolean);

  return (
    <div className="flipbook-wrap">
      <h1 className="visually-hidden">{title}</h1>
      <div
        className={`flipbook ${wide ? "spread" : "single"} ${atStart ? "at-start" : ""} ${atEnd ? "at-end" : ""} ${animate ? "" : "still"} ${zoomed && wide ? "zoomed" : ""}`}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
      >
        {wide ? (
          <div className="book">
            {Array.from({ length: leaves }, (_, i) => {
              const turned = i < spread;
              const z = flipping === i ? leaves + 2 : turned ? i + 1 : leaves - i;
              return (
                <div key={i} className={`leaf${turned ? " turned" : ""}${flipping === i ? " flipping" : ""}`} style={{ zIndex: z }}>
                  {face(2 * i, "front")}
                  {face(2 * i + 1, "back")}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="book">
            <div className="leaf solo">{face(p, "front")}</div>
            {single && (
              <div className={`leaf solo ghost ${single.dir}`} aria-hidden="true" inert>
                <div className={`face front tone-${pages[single.from].tone ?? "paper"}`}>
                  <div className="page-inner">{pages[single.from].content}</div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="flip-controls">
        <button type="button" className="btn btn-outline" onClick={prev} disabled={atStart}>
          <span aria-hidden="true">&larr;</span> Previous
        </button>
        <p id={statusId} className="flip-status" role="status" aria-live="polite">{statusText}</p>
        <button type="button" className="btn btn-solid" onClick={next} disabled={atEnd}>
          {atStart ? "Open the book" : "Next"} <span aria-hidden="true">&rarr;</span>
        </button>
      </div>
      <div className="flip-extras">
        <label>
          <span>Go to page</span>{" "}
          <select value={wide ? (visible[visible.length - 1] ?? p) : p} onChange={(e) => go(Number(e.target.value))}>
            {pages.map((pg, i) => (
              <option key={i} value={i}>{i + 1}. {pg.label}</option>
            ))}
          </select>
        </label>
        {wide && (
          <button type="button" className="btn btn-outline" aria-pressed={zoomed} onClick={() => setZoomed((z) => !z)}>
            Bigger pages
          </button>
        )}
        {textHref && <Link href={textHref}>Read these pages as plain text</Link>}
        <span className="flip-tip">Tip: click a page, swipe, or use the &larr; &rarr; keys.</span>
      </div>
    </div>
  );
}
