import type { Metadata } from "next";
import Link from "next/link";
import { PieceExplorer } from "@/components/PieceExplorer";
import { issue, readingOrder } from "@/content/issue";

export const metadata: Metadata = {
  title: "Issue 1: Dreams",
  description: "Table of contents for KLS STEAM Issue 1, Winter 2026.",
};

export default function IssuePage() {
  return (
    <>
      <div className="container page-head">
        <p className="eyebrow">Issue 1 · Winter 2026 · Theme: {issue.theme}</p>
        <h1>Inside the issue</h1>
        <p>
          Four poems, one piece of prose, an editors&rsquo; note and a painting on the cover.
          Filter by form, search for a word, or let the night choose for you.
        </p>
      </div>
      <div className="container">
        <PieceExplorer pieces={readingOrder} headingLevel={2} />
        <h2 style={{ marginTop: "4rem" }}>Also in this issue</h2>
        <ul>
          <li><Link href="/cover">About the Cover: <em>Dreamscapes</em> by Isha Ghosh</Link></li>
          <li><Link href="/contributors">Contributor Bios</Link></li>
          <li><Link href="/editors">Editors&rsquo; Bios</Link></li>
        </ul>
      </div>
    </>
  );
}
