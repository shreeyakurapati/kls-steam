import Link from "next/link";
import type { Person } from "@/content/issue";
import { getPiece } from "@/content/issue";
import { Rich } from "./Rich";

const piecePage: Record<string, number> = {
  "editors-note": 7, hamartia: 8, underbrush: 10, "the-approach": 11,
  "13-ways-of-looking-at-dust": 12, "a-chaotic-friday": 15,
};

function initials(name: string) {
  if (name === "Anonymous") return "?";
  return name.split(" ").map((n) => n[0]).join("").slice(0, 2);
}

export function PersonCard({ person, headingLevel = 2 }: { person: Person; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <article className="person reveal" id={person.slug} aria-labelledby={`${person.slug}-name`} tabIndex={-1}>
      <div className="avatar" aria-hidden="true">{initials(person.name)}</div>
      {person.role && <p className="role">{person.role}</p>}
      <H id={`${person.slug}-name`}>{person.name}</H>
      {person.bio.length ? (
        person.bio.map((b, i) => (
          <p key={i}>
            <Rich text={b} />
          </p>
        ))
      ) : (
        <p className="empty">A bio for {person.name} wasn&rsquo;t available for this issue.</p>
      )}
      {person.works.length > 0 && (
        <p className="works">
          In this issue:{" "}
          {person.works.map((slug, i) => {
            const piece = getPiece(slug);
            if (!piece) return null;
            return (
              <span key={slug}>
                {i > 0 && ", "}
                <Link href={`/issues/1#page-${piecePage[slug] ?? 1}`}>{piece.kind === "letter" ? piece.title : `“${piece.title}”`}</Link>
              </span>
            );
          })}
        </p>
      )}
      {person.slug === "isha-ghosh" && (
        <p className="works">
          In this issue: <Link href="/issues/1#page-17">the cover, <em>Dreamscapes</em></Link>
        </p>
      )}
    </article>
  );
}
