import type { Metadata } from "next";
import { PersonCard } from "@/components/PersonCard";
import { contributors } from "@/content/issue";

export const metadata: Metadata = {
  title: "Contributors",
  description: "The student writers and artist of KLS STEAM Issue 1.",
};

export default function ContributorsPage() {
  return (
    <>
      <div className="container page-head">
        <p className="eyebrow">Contributor Bios</p>
        <h1>The dreamers</h1>
        <p>The students whose poems, prose and painting make up Issue 1.</p>
      </div>
      <div className="container">
        <div className="people">
          {contributors.map((c) => (
            <PersonCard key={c.slug} person={c} />
          ))}
        </div>
      </div>
    </>
  );
}
