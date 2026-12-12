import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FlipBook, type FlipPage } from "@/components/FlipBook";
import { issue1Pages } from "@/components/Issue1Pages";
import { getIssue, issues } from "@/content/issues";

export const dynamicParams = false;

const books: Record<string, FlipPage[]> = { "1": issue1Pages };

export function generateStaticParams() {
  return issues.map((i) => ({ id: i.id }));
}

export async function generateMetadata({ params }: PageProps<"/issues/[id]">): Promise<Metadata> {
  const { id } = await params;
  const issue = getIssue(id);
  if (!issue) return {};
  return { title: `Issue ${issue.number}: ${issue.theme}`, description: issue.blurb };
}

export default async function IssueBook({ params }: PageProps<"/issues/[id]">) {
  const { id } = await params;
  const issue = getIssue(id);
  const pages = books[id];
  if (!issue || !pages) notFound();
  return (
    <div className="flip-shell">
      <div className="book-bar container">
        <Link href="/" className="back-link"><span aria-hidden="true">&larr;</span> All issues</Link>
        <p className="book-title">Issue {issue.number} · {issue.season} · {issue.theme}</p>
        <Link href={`/issues/${issue.id}/cover`} className="back-link">Plain text view</Link>
      </div>
      <FlipBook pages={pages} title={`KLS STEAM, Issue ${issue.number}, ${issue.season}: flip book`} />
    </div>
  );
}
