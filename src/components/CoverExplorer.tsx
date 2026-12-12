"use client";

import Image from "next/image";
import { useState } from "react";
import { issue } from "@/content/issue";

export function CoverExplorer() {
  const spots = issue.cover.hotspots;
  const [active, setActive] = useState<string | null>(null);
  const current = spots.find((s) => s.id === active);

  return (
    <div>
      <div className="cover-stage">
        <Image
          src="/images/dreamscapes.jpg"
          alt={issue.cover.alt}
          width={1494}
          height={566}
          priority
          sizes="(max-width: 1160px) 100vw, 1120px"
        />
        {spots.map((s, i) => (
          <button
            key={s.id}
            type="button"
            className="hotspot"
            style={{ left: `${s.x}%`, top: `${s.y}%` }}
            aria-pressed={active === s.id}
            aria-controls="cover-panel"
            onClick={() => setActive(active === s.id ? null : s.id)}
          >
            <span aria-hidden="true">{i + 1}</span>
            <span className="visually-hidden">{s.label}</span>
          </button>
        ))}
      </div>
      <ul className="spot-list" aria-label="Parts of the painting">
        {spots.map((s, i) => (
          <li key={s.id}>
            <button
              type="button"
              className="chip"
              aria-pressed={active === s.id}
              aria-controls="cover-panel"
              onClick={() => setActive(active === s.id ? null : s.id)}
            >
              {i + 1}. {s.label}
            </button>
          </li>
        ))}
      </ul>
      <div id="cover-panel" className="cover-panel" aria-live="polite">
        {current ? (
          <>
            <h3>{current.label}</h3>
            <p>{current.text}</p>
            <p className="eyebrow" style={{ margin: 0 }}>In the artist&rsquo;s words</p>
          </>
        ) : (
          <p className="empty" style={{ margin: 0 }}>
            Choose a glowing number on the painting, or a button above, to hear what Isha Ghosh meant by that part of the dream.
          </p>
        )}
      </div>
    </div>
  );
}
