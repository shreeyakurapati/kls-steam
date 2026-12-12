import type { Metadata } from "next";
import { CoverExplorer } from "@/components/CoverExplorer";
import { issue } from "@/content/issue";

export const metadata: Metadata = {
  title: "About the Cover: Dreamscapes",
  description: "Explore Dreamscapes, the acrylic painting by Isha Ghosh on the cover of KLS STEAM Issue 1.",
};

export default function CoverPage() {
  return (
    <>
      <div className="container page-head">
        <p className="eyebrow">About the Cover</p>
        <h1><em>Dreamscapes</em></h1>
        <p>{issue.cover.credit}</p>
      </div>
      <div className="container">
        <CoverExplorer />
        <div className="narrow" style={{ marginTop: "3.5rem", marginInline: 0 }}>
          <h2>The artist&rsquo;s statement</h2>
          <blockquote style={{ margin: 0, fontSize: "1.25rem", fontStyle: "italic", borderLeft: "3px solid var(--accent)", paddingLeft: "1.25rem" }}>
            <p>{issue.cover.statement}</p>
          </blockquote>
          <h2 style={{ marginTop: "3rem" }}>About Isha Ghosh</h2>
          <p>{issue.cover.artistBio}</p>
        </div>
      </div>
    </>
  );
}
