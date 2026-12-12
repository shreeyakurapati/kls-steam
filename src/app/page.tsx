import Image from "next/image";
import Link from "next/link";
import { Starfield } from "@/components/Starfield";
import { issues } from "@/content/issues";

export default function Home() {
  const latest = issues[issues.length - 1];
  return (
    <>
      <section className="hero hero-compact" aria-labelledby="hero-title">
        <Starfield />
        <div className="container">
          <h1 id="hero-title">
            <span className="hero-wordmark" aria-hidden="true" />
            <span className="visually-hidden">KLS STEAM</span>
            <span className="script">A Literary Journal</span>
          </h1>
          <p className="issue-line">Poems, prose and art by students of Khan Lab School</p>
          <div className="btn-row">
            <Link className="btn btn-primary" href={`/issues/${latest.id}`}>
              Open the latest issue
            </Link>
            <Link className="btn btn-ghost" href="/editors">Meet the editors</Link>
          </div>
          <p className="hint">Move across the night sky, or click or tap it to send a shooting star.</p>
        </div>
      </section>

      <section className="block" aria-labelledby="shelf-title">
        <div className="container">
          <p className="eyebrow">The archive</p>
          <h2 id="shelf-title">Every issue</h2>
          <p style={{ color: "var(--muted)", maxWidth: "52ch", marginTop: 0 }}>
            Pick a cover to open it, then turn the pages to read the whole issue.
          </p>
          <ul className="shelf">
            {[...issues].reverse().map((issue) => (
              <li key={issue.id}>
                <Link className="shelf-item" href={`/issues/${issue.id}`}>
                  <span className="shelf-cover">
                    <Image src={issue.coverImage} alt="" width={1200} height={1500} sizes="(max-width: 640px) 80vw, 320px" priority />
                  </span>
                  <span className="shelf-meta">
                    <span className="shelf-num">Issue {issue.number} · {issue.season}</span>
                    <span className="shelf-theme">{issue.theme}</span>
                    <span className="shelf-blurb">{issue.blurb}</span>
                    <span className="shelf-open">Open Issue {issue.number} <span aria-hidden="true">&rarr;</span></span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
