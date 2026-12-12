"use client";

import { useCallback, useSyncExternalStore } from "react";

type Key = "theme" | "motion";
const DEFAULTS: Record<Key, string> = { theme: "dawn", motion: "on" };

function read(key: Key): string {
  if (typeof document === "undefined") return DEFAULTS[key];
  return document.documentElement.dataset[key] ?? DEFAULTS[key];
}

const listeners = new Set<() => void>();
function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function usePref(key: Key): [string, (v: string) => void] {
  const value = useSyncExternalStore(subscribe, () => read(key), () => DEFAULTS[key]);
  const set = useCallback(
    (v: string) => {
      document.documentElement.dataset[key] = v;
      try {
        localStorage.setItem(`kls-${key}`, v);
      } catch {}
      listeners.forEach((l) => l());
    },
    [key],
  );
  return [value, set];
}

/** Runs before paint so the saved theme never flashes. */
export const prefsScript = `(function(){try{var d=document.documentElement;d.classList.remove('no-js');var t=localStorage.getItem('kls-theme');if(!t){t=matchMedia('(prefers-color-scheme: dark)').matches?'night':'dawn'}d.dataset.theme=t;var m=localStorage.getItem('kls-motion');if(!m){m=matchMedia('(prefers-reduced-motion: reduce)').matches?'off':'on'}d.dataset.motion=m}catch(e){}})();`;
