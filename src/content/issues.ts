import { contributors, editors, editorsNote, issue as issue1, pieces, type Piece } from "./issue";

/** One page of an issue's flip-through reader. */
export type IssuePage =
  | { slug: string; label: string; type: "cover" }
  | { slug: string; label: string; type: "masthead" }
  | { slug: string; label: string; type: "contents" }
  | { slug: string; label: string; type: "piece"; piece: Piece }
  | { slug: string; label: string; type: "about-cover" }
  | { slug: string; label: string; type: "contributors" }
  | { slug: string; label: string; type: "editors" }
  | { slug: string; label: string; type: "your-turn" };

export interface Issue {
  /** Used in the URL: /issues/<id> */
  id: string;
  number: number;
  season: string;
  theme: string;
  coverImage: string;
  coverAlt: string;
  blurb: string;
  pages: IssuePage[];
}

export const issues: Issue[] = [
  {
    id: "1",
    number: 1,
    season: issue1.season,
    theme: issue1.theme,
    coverImage: "/images/issue-1-cover.jpg",
    coverAlt:
      "Cover of KLS STEAM Issue 1, Winter 2026: the title KLS STEAM in spiky navy letters with A Literary Journal in red script, beside Isha Ghosh's painting Dreamscapes of dreaming girls among clouds, moons and a dreamcatcher.",
    blurb: "Our first issue asks: what is a dream you will never forget, or wish you could change the ending to?",
    pages: [
      { slug: "cover", label: "Cover", type: "cover" },
      { slug: "masthead", label: "Masthead", type: "masthead" },
      { slug: "contents", label: "Table of Contents", type: "contents" },
      ...[editorsNote, ...pieces].map(
        (p) => ({ slug: p.slug, label: p.kind === "letter" ? p.title : `“${p.title}” — ${p.author}`, type: "piece", piece: p }) as IssuePage,
      ),
      { slug: "about-the-cover", label: "About the Cover", type: "about-cover" },
      { slug: "contributors", label: "Contributor Bios", type: "contributors" },
      { slug: "editors", label: "Editors’ Bios", type: "editors" },
      { slug: "your-turn", label: "Your Turn: A Dream Notebook", type: "your-turn" },
    ],
  },
];

export function getIssue(id: string) {
  return issues.find((i) => i.id === id);
}

export { contributors, editors, issue1 };
