import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PieceBody } from "@/components/PieceBody";
import { ReaderTools } from "@/components/ReaderTools";
import { Rich } from "@/components/Rich";
import { contributors, getPiece, readingOrder } from "@/content/issue";

export const dynamicParams = false;

export function generateStaticParams() {
  return readingOrder.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/read/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const piece = getPiece(slug);
  if (!piece) return {};
  return { title: `${piece.title} by ${piece.author}`, description: piece.teaser };
}

const kindLabel = { poem: "Poem", prose: "Prose", letter: "Editors’ Note" } as const;

export default async function ReadPage({ params }: PageProps<"/read/[slug]">) {
  const { slug } = await params;
  const piece = getPiece(slug);
  if (!piece) notFound();
  const i = readingOrder.findIndex((p) => p.slug === slug);
  const prev = readingOrder[i - 1];
  const next = readingOrder[i + 1];
  const person = contributors.find((c) => c.slug === piece.authorSlug);

  return (
    <article className="narrow" aria-labelledby="piece-title">
      <header className="piece-head">
        <p className="kind">{kindLabel[piece.kind]} · {i + 1} of {readingOrder.length}</p>
        <h1 id="piece-title">{piece.title}</h1>
        {piece.kind === "letter" ? (
          <p className="author">from <Link href="/editors">the editors</Link></p>
        ) : (
          <p className="author">
            by <Link href={`/contributors#${piece.authorSlug}`}>{piece.author}</Link>
          </p>
        )}
        {piece.epigraph && <p className="epigraph">{piece.epigraph}</p>}
      </header>
      <ReaderTools />
      <PieceBody piece={piece} />

      {person && (
        <aside className="about-author" aria-labelledby="about-author">
          <h2 id="about-author">About {person.name}</h2>
          {person.bio.length ? (
            person.bio.map((b, k) => <p key={k}><Rich text={b} /></p>)
          ) : (
            <p>A bio for {person.name} wasn&rsquo;t available for this issue. The poem speaks for itself.</p>
          )}
        </aside>
      )}

      <nav className="piece-nav" aria-label="More from this issue">
        {prev && (
          <Link href={`/read/${prev.slug}`} rel="prev">
            <span className="dir">Previous</span>
            <span className="t">{prev.title}</span>
          </Link>
        )}
        {next ? (
          <Link className="next" href={`/read/${next.slug}`} rel="next">
            <span className="dir">Next</span>
            <span className="t">{next.title}</span>
          </Link>
        ) : (
          <Link className="next" href="/cover">
            <span className="dir">Next</span>
            <span className="t">About the Cover</span>
          </Link>
        )}
      </nav>
    </article>
  );
}
