"use client";

import { useEffect, useRef, useState } from "react";
import { usePref } from "./Prefs";

const SIZES = [1.05, 1.15, 1.25, 1.4, 1.6, 1.8];

/** Text size controls, a reading progress bar, and a lights toggle for long pieces. */
export function ReaderTools() {
  const [idx, setIdx] = useState(2);
  const [theme, setTheme] = usePref("theme");
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const saved = Number(localStorage.getItem("kls-size"));
      if (saved >= 0 && saved < SIZES.length && localStorage.getItem("kls-size") !== null) setIdx(saved);
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.style.setProperty("--reader-size", `${SIZES[idx]}rem`);
    try {
      localStorage.setItem("kls-size", String(idx));
    } catch {}
  }, [idx]);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div ref={bar} className="reader-progress" aria-hidden="true" />
      <div className="reader-tools" role="group" aria-label="Reading settings">
        <span className="label">Text size</span>
        <button type="button" className="icon-btn" onClick={() => setIdx((i) => Math.max(0, i - 1))} disabled={idx === 0}>
          A<span aria-hidden="true">&minus;</span>
          <span className="visually-hidden"> Smaller text</span>
        </button>
        <button type="button" className="icon-btn" onClick={() => setIdx((i) => Math.min(SIZES.length - 1, i + 1))} disabled={idx === SIZES.length - 1}>
          A<span aria-hidden="true">+</span>
          <span className="visually-hidden"> Larger text</span>
        </button>
        <button type="button" className="icon-btn" onClick={() => setTheme(theme === "night" ? "dawn" : "night")}>
          {theme === "night" ? "Lights on" : "Read in the dark"}
        </button>
      </div>
    </>
  );
}
