import { issue as issue1 } from "./issue";

export interface Issue {
  /** Used in the URL: /issues/<id> */
  id: string;
  number: number;
  season: string;
  theme: string;
  coverImage: string;
  coverAlt: string;
  blurb: string;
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
  },
];

export function getIssue(id: string) {
  return issues.find((i) => i.id === id);
}


