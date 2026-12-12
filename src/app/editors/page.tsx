import type { Metadata } from "next";
import Link from "next/link";
import { PersonCard } from "@/components/PersonCard";
import { editors } from "@/content/issue";

export const metadata: Metadata = {
  title: "The Editors",
  description: "Meet Shreeya Kurapati and Aria Patel, Co-Editors-in-Chief of KLS STEAM.",
};

export default function EditorsPage() {
  return (
    <>
      <div className="container page-head">
        <p className="eyebrow">Editors&rsquo; Bios</p>
        <h1>Meet the editors</h1>
        <p>
          KLS STEAM is led by two Co-Editors-in-Chief at Khan Lab School, who asked this issue&rsquo;s contributors
          for a dream they will never forget.
        </p>
      </div>
      <div className="container">
        <div className="people">
          {editors.map((e) => (
            <PersonCard key={e.slug} person={e} />
          ))}
        </div>
        <section className="block" aria-labelledby="note-cta">
          <div className="narrow" style={{ textAlign: "center" }}>
            <p className="script" style={{ fontSize: "3rem", color: "var(--accent)", margin: 0, lineHeight: 1 }} aria-hidden="true">
              Dream on,
            </p>
            <h2 id="note-cta">Read their Editors&rsquo; Note</h2>
            <p>&ldquo;Ask yourself: what might your dreams be telling you?&rdquo;</p>
            <Link className="btn btn-solid" href="/issues/1/editors-note">Open the note</Link>
          </div>
        </section>
      </div>
    </>
  );
}
