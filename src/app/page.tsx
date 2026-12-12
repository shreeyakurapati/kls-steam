import Image from "next/image";
import Link from "next/link";
import { Starfield } from "@/components/Starfield";
import { PieceExplorer } from "@/components/PieceExplorer";
import { DreamJournal } from "@/components/DreamJournal";
import { editors, editorsNote, issue, readingOrder } from "@/content/issue";

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <Starfield />
        <div className="container hero-inner">
          <div>
            <h1 id="hero-title">
              <span className="hero-wordmark" aria-hidden="true" />
              <span className="visually-hidden">KLS STEAM</span>
              <span className="script">A Literary Journal</span>
            </h1>
            <p className="issue-line">Issue 1 &nbsp;|&nbsp; Winter 2026 &nbsp;·&nbsp; by students of Khan Lab School</p>
            <p className="lede">
              Our first issue is about dreams: the ones you never forget, and the ones you wish you could change the ending to.
            </p>
            <div className="btn-row" style={{ marginTop: "2rem" }}>
              <Link className="btn btn-primary" href="/read/editors-note">Start reading</Link>
              <Link className="btn btn-ghost" href="/cover">Step into the cover</Link>
            </div>
            <p className="hint">Move across the night sky, or click or tap it to send a shooting star.</p>
          </div>
          <figure className="hero-art" style={{ margin: 0 }}>
            <Link href="/cover" aria-label="Dreamscapes by Isha Ghosh: explore the cover">
              <Image
                src="/images/dreamscapes.jpg"
                alt={issue.cover.alt}
                width={1494}
                height={566}
                priority
                sizes="(max-width: 900px) 100vw, 480px"
              />
            </Link>
            <figcaption>
              <em>Dreamscapes</em> by Isha Ghosh, acrylic
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="block" aria-labelledby="prompt-title">
        <div className="container reveal">
          <p className="eyebrow" id="prompt-title">This issue&rsquo;s question</p>
          <p className="prompt-quote">{issue.prompt}</p>
          <p style={{ maxWidth: "52ch", color: "var(--muted)", marginTop: "1.5rem", fontSize: "1.2rem" }}>
            This issue&rsquo;s literary works blend the real world with ones only reachable at night.
          </p>
        </div>
      </section>

      <section className="block alt" aria-labelledby="contents-title" id="contents">
        <div className="container">
          <div className="reveal">
            <p className="eyebrow">Table of contents</p>
            <h2 id="contents-title">Inside Issue 1</h2>
          </div>
          <PieceExplorer pieces={readingOrder} />
        </div>
      </section>

      <section className="block" aria-labelledby="note-title">
        <div className="narrow reveal">
          <p className="eyebrow">From the editors</p>
          <h2 id="note-title">&ldquo;Dear reader&hellip;&rdquo;</h2>
          <p style={{ fontSize: "1.3rem" }}>{editorsNote.teaser} Nevertheless, we are so grateful to have you here, reading our first-ever literary journal.</p>
          <p>
            &mdash; {editors.map((e) => e.name).join(" and ")}, Co-Editors-in-Chief
          </p>
          <div className="btn-row">
            <Link className="btn btn-solid" href="/read/editors-note">Read the full note</Link>
            <Link className="btn btn-outline" href="/editors">Meet the editors</Link>
          </div>
        </div>
      </section>

      <section className="block alt" aria-labelledby="journal-title">
        <div className="narrow reveal">
          <p className="eyebrow">Your turn</p>
          <h2 id="journal-title">Keep a dream notebook</h2>
          <p>
            Our contributors answered a question. Now you can too. Write down a dream before it slips away.
          </p>
          <DreamJournal prompt={issue.prompt} />
        </div>
      </section>
    </>
  );
}
