"use client";

import Link from "next/link";
import { useId, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { Piece } from "@/content/issue";
import { CrescentMark } from "./Icons";

type Filter = "all" | "poem" | "prose" | "letter";
const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "Everything" },
  { id: "poem", label: "Poems" },
  { id: "prose", label: "Prose" },
  { id: "letter", label: "Editors’ Note" },
];
const kindLabel: Record<Piece["kind"], string> = { poem: "Poem", prose: "Prose", letter: "Letter" };

export function PieceExplorer({ pieces, headingLevel = 3 }: { pieces: Piece[]; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  const [filter, setFilter] = useState<Filter>("all");
  const [q, setQ] = useState("");
  const router = useRouter();
  const searchId = useId();

  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return pieces.filter((p) => {
      if (filter !== "all" && p.kind !== filter) return false;
      if (!needle) return true;
      const hay = [p.title, p.author, p.body, ...(p.sections?.map((s) => s.body) ?? [])].join(" ").toLowerCase();
      return hay.includes(needle);
    });
  }, [pieces, filter, q]);

  const drift = () => {
    const pool = pieces.filter((p) => p.kind !== "letter");
    const pick = pool[Math.floor(Math.random() * pool.length)];
    router.push(`/read/${pick.slug}`);
  };

  return (
    <div>
      <div className="explorer-controls">
        <div role="group" aria-label="Filter by form" style={{ display: "flex", flexWrap: "wrap", gap: ".5rem" }}>
          {filters.map((f) => (
            <button key={f.id} type="button" className="chip" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
              {f.label}
            </button>
          ))}
        </div>
        <label htmlFor={searchId} className="visually-hidden">Search the issue</label>
        <input
          id={searchId}
          className="search"
          type="search"
          placeholder="Search a word, like “moon”"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <button type="button" className="btn btn-solid" onClick={drift}>
          Drift to a random piece
        </button>
      </div>
      <p className="visually-hidden" role="status" aria-live="polite">
        {shown.length === 1 ? "1 piece shown" : `${shown.length} pieces shown`}
      </p>
      {shown.length === 0 ? (
        <p className="empty">Nothing here yet. Even dreams have blank pages. Try another word.</p>
      ) : (
        <ul className="cards">
          {shown.map((p) => (
            <li key={p.slug}>
              <article className="card">
                <CrescentMark className="moon" />
                <span className="num">{kindLabel[p.kind]}</span>
                <H>
                  <Link href={`/read/${p.slug}`}>{p.title}</Link>
                </H>
                <p className="by">by {p.author}</p>
                <p className="teaser">{p.teaser}</p>
              </article>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
