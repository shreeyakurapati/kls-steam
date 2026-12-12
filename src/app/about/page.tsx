import type { Metadata } from "next";
import Link from "next/link";
import { issue } from "@/content/issue";

export const metadata: Metadata = {
  title: "About & Masthead",
  description: "Masthead, copyright and acknowledgments for KLS STEAM Issue 1.",
};

export default function AboutPage() {
  return (
    <>
      <div className="container page-head">
        <p className="eyebrow">About</p>
        <h1>KLS STEAM</h1>
        <p>
          <span className="script" style={{ fontSize: "2.2rem", color: "var(--accent)" }}>A Literary Journal</span>
          <br />
          by students of {issue.school}, {issue.place}.
        </p>
      </div>
      <div className="narrow" style={{ marginInline: "auto" }}>
        <h2>Masthead</h2>
        <dl className="masthead">
          {issue.masthead.map((m) => (
            <div key={m.role}>
              <dt>{m.role}</dt>
              {m.names.map((n) => (
                <dd key={n}>{n}</dd>
              ))}
            </div>
          ))}
        </dl>
        <h2 style={{ marginTop: "3rem" }}>Copyright &amp; Acknowledgments</h2>
        {issue.copyright.map((c) => (
          <p key={c}>{c}</p>
        ))}
        <p>Cover Art: <Link href="/issues/1/about-the-cover"><em>Dreamscapes</em></Link> by Isha Ghosh, Class of 2027. Acrylic, 2024.</p>
      </div>
    </>
  );
}
