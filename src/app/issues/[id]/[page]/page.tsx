import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookNav, PagesMenu } from "@/components/BookNav";
import { CoverExplorer } from "@/components/CoverExplorer";
import { DreamJournal } from "@/components/DreamJournal";
import { PersonCard } from "@/components/PersonCard";
import { PieceBody } from "@/components/PieceBody";
import { ReaderTools } from "@/components/ReaderTools";
import { Rich } from "@/components/Rich";
import { contributors, editors, getIssue, issue1, issues, type Issue, type IssuePage } from "@/content/issues";

export const dynamicParams = false;

export function generateStaticParams() {
  return issues.flatMap((issue) => issue.pages.map((p) => ({ id: issue.id, page: p.slug })));
}

export async function generateMetadata({ params }: PageProps<"/issues/[id]/[page]">): Promise<Metadata> {
  const { id, page } = await params;
  const issue = getIssue(id);
  const p = issue?.pages.find((x) => x.slug === page);
  if (!issue || !p) return {};
  const title = p.type === "piece" ? `${p.piece.title} by ${p.piece.author}` : p.label;
  return {
    title: `${title} · Issue ${issue.number}`,
    description: p.type === "piece" ? p.piece.teaser : issue.blurb,
  };
}

const kindLabel = { poem: "Poem", prose: "Prose", letter: "Editors’ Note" } as const;

function PageContent({ issue, page }: { issue: Issue; page: IssuePage }) {
  const link = (slug: string) => `/issues/${issue.id}/${slug}`;
  switch (page.type) {
    case "cover":
      return (
        <div className="cover-page">
          <h1 className="visually-hidden">KLS STEAM, Issue {issue.number}, {issue.season}: cover</h1>
          <Image src={issue.coverImage} alt={issue.coverAlt} width={1200} height={1500} priority sizes="(max-width: 700px) 92vw, 560px" />
          <Link className="btn btn-solid" href={link(issue.pages[1].slug)}>
            Open the issue <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      );
    case "masthead":
      return (
        <>
          <p className="eyebrow">Issue {issue.number} | {issue.season}</p>
          <h1>KLS STEAM</h1>
          <p className="script" style={{ fontSize: "2.4rem", color: "var(--accent)", margin: "-.4rem 0 1rem" }}>A Literary Journal</p>
          <p>{issue1.school}<br />{issue1.place}</p>
          <dl className="masthead">
            {issue1.masthead.map((m) => (
              <div key={m.role}>
                <dt>{m.role}</dt>
                {m.names.map((n) => <dd key={n}>{n}</dd>)}
              </div>
            ))}
          </dl>
          <h2 style={{ fontSize: "1.4rem", marginTop: "2rem" }}>Copyright &amp; Acknowledgments</h2>
          {issue1.copyright.map((c) => <p key={c} className="small-print">{c}</p>)}
          <p className="small-print">Cover Art: <em>Dreamscapes</em> by Isha Ghosh, Class of 2027. Acrylic, 2024.</p>
        </>
      );
    case "contents":
      return (
        <>
          <h1>Table of Contents</h1>
          <ol className="toc">
            {issue.pages.slice(3).map((p) => (
              <li key={p.slug}>
                <Link href={link(p.slug)}>
                  <span className="toc-title">{p.label}</span>
                  <span className="toc-dots" aria-hidden="true" />
                  <span className="toc-pg"><span className="visually-hidden">page </span>{issue.pages.indexOf(p) + 1}</span>
                </Link>
              </li>
            ))}
          </ol>
        </>
      );
    case "piece": {
      const piece = page.piece;
      const person = contributors.find((c) => c.slug === piece.authorSlug);
      return (
        <>
          <header className="piece-head">
            <p className="kind">{kindLabel[piece.kind]}</p>
            <h1>{piece.title}</h1>
            {piece.kind === "letter" ? (
              <p className="author">from <Link href="/editors">the editors</Link></p>
            ) : (
              <p className="author">by <Link href={`${link("contributors")}#${piece.authorSlug}`}>{piece.author}</Link></p>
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
                <p>A bio for {person.name} wasn&rsquo;t available for this issue.</p>
              )}
            </aside>
          )}
        </>
      );
    }
    case "about-cover":
      return (
        <>
          <h1>About the Cover</h1>
          <p className="eyebrow" style={{ marginTop: "-.5rem" }}><em>Dreamscapes</em> by Isha Ghosh</p>
          <CoverExplorer />
          <h2 style={{ marginTop: "2.5rem" }}>The artist&rsquo;s statement</h2>
          <blockquote className="statement"><p>{issue1.cover.statement}</p></blockquote>
          <h2>About Isha Ghosh</h2>
          <p>{issue1.cover.artistBio}</p>
          <p className="small-print">{issue1.cover.credit}</p>
        </>
      );
    case "contributors":
      return (
        <>
          <h1>Contributor Bios</h1>
          <div className="people stack">
            {contributors.filter((c) => c.slug !== "isha-ghosh").map((c) => <PersonCard key={c.slug} person={c} />)}
          </div>
        </>
      );
    case "editors":
      return (
        <>
          <h1>Editors&rsquo; Bios</h1>
          <div className="people stack">
            {editors.map((e) => <PersonCard key={e.slug} person={e} />)}
          </div>
        </>
      );
    case "your-turn":
      return (
        <>
          <p className="eyebrow">The last page is yours</p>
          <h1>Your turn</h1>
          <p>Our contributors answered a question. Now you can too. Write down a dream before it slips away.</p>
          <DreamJournal prompt={issue1.prompt} />
          <p style={{ marginTop: "2rem" }}>
            <span className="script" style={{ fontSize: "2.4rem", color: "var(--accent)" }}>Dream on.</span>
          </p>
        </>
      );
  }
}

export default async function IssuePageRoute({ params }: PageProps<"/issues/[id]/[page]">) {
  const { id, page } = await params;
  const issue = getIssue(id);
  if (!issue) notFound();
  const index = issue.pages.findIndex((p) => p.slug === page);
  if (index < 0) notFound();
  const current = issue.pages[index];
  const prev = issue.pages[index - 1];
  const next = issue.pages[index + 1];
  const lite = (p?: IssuePage) => (p ? { slug: p.slug, label: p.label } : undefined);

  return (
    <div className={`reader-shell${current.type === "cover" ? " is-cover" : ""}`}>
      <div className="book-bar">
        <Link href={`/issues/${issue.id}#page-1`} className="back-link"><span aria-hidden="true">&larr;</span> Flip book view</Link>
        <p className="book-title">Issue {issue.number} · {issue.season} · Plain text view</p>
        <PagesMenu issueId={issue.id} current={current.slug} pages={issue.pages.map((p) => ({ slug: p.slug, label: p.label }))} />
      </div>
      <article className={`book-page type-${current.type}`} aria-label={`Page ${index + 1}: ${current.label}`}>
        <PageContent issue={issue} page={current} />
        <span className="folio" aria-hidden="true">{index + 1}</span>
      </article>
      <BookNav issueId={issue.id} index={index} total={issue.pages.length} current={current.slug} prev={lite(prev)} next={lite(next)} />
    </div>
  );
}
