import Image from "next/image";
import type { FlipPage } from "./FlipBook";
import { Stanzas } from "./PieceBody";
import { Rich } from "./Rich";
import { contributors, editors, editorsNote, issue, pieces } from "@/content/issue";

/* Issue 1 laid out page for page as in the printed journal (8 x 10 in, 20 pages). */

const [hamartia, underbrush, approach, dust, friday] = pieces;
const text = (slug: string) => `/issues/1/${slug}`;

function Folio({ n, side }: { n: number; side: "left" | "right" }) {
  return <span className={`folio-print ${side}`} aria-label={`Printed page ${n}`}>{n}</span>;
}

function RunningHead({ children }: { children: string }) {
  return <h2 className="running-head">{children}<span className="visually-hidden"> (continued)</span></h2>;
}

function PoemPage({ title, author, epigraph, children }: { title: string; author?: string; epigraph?: string; children: React.ReactNode }) {
  return (
    <div className="pp-poem">
      <div className="pp-side">
        {title && <h2 className="pp-title">{title}</h2>}
        {epigraph && <p className="pp-epigraph">{epigraph}</p>}
        {author && <p className="pp-author">{author}</p>}
      </div>
      <div className="pp-lines">{children}</div>
    </div>
  );
}

function DustSections({ from, to }: { from: number; to: number }) {
  return (
    <>
      {dust.sections!.slice(from, to).map((s) => (
        <div className="pp-section" key={s.label}>
          <span className="pp-num">{s.label}</span>
          <Stanzas text={s.body} />
        </div>
      ))}
    </>
  );
}

const ham = hamartia.body.split(/\n\s*\n/);
const fri = friday.body.split(/\n\s*\n/);

export const issue1Pages: FlipPage[] = [
  {
    label: "Front cover",
    tone: "cover",
    content: (
      <Image
        className="pp-cover"
        src="/images/issue-1-cover.jpg"
        alt="Front cover: KLS STEAM, A Literary Journal, Issue 1, Winter 2026, with Isha Ghosh's painting Dreamscapes of dreaming girls among clouds, moons and a dreamcatcher."
        width={1200}
        height={1500}
        priority
        sizes="(max-width: 900px) 92vw, 45vw"
      />
    ),
    textHref: text("cover"),
  },
  { label: "Inside front cover", tone: "navy", content: null },
  {
    label: "Title page",
    content: (
      <div className="pp-titlepage">
        <h2>KLS STEAM</h2>
        <p className="pp-sub">A Literary Journal</p>
        <p className="pp-issue">Issue 1 | Winter 2026</p>
        <p className="pp-by">by students of Khan Lab School</p>
      </div>
    ),
    textHref: text("masthead"),
  },
  {
    label: "Masthead and copyright",
    content: (
      <div className="pp-small">
        <h2 className="visually-hidden">Masthead</h2>
        <p><strong>KLS STEAM</strong><br />Issue 1 | Winter 2026<br />{issue.school}<br />{issue.place}</p>
        {issue.masthead.map((m) => (
          <p key={m.role}><strong>{m.role}</strong><br />{m.names.join(m.role === "Co-Editors-in-Chief" ? "\n" : ", ").split("\n").map((n, i) => <span key={i}>{i > 0 && <br />}{n}</span>)}</p>
        ))}
        <p style={{ marginTop: "2.2em" }}><strong>Copyright &amp; Acknowledgments</strong></p>
        {issue.copyright.map((c) => <p key={c}>{c}</p>)}
        <p>Cover Art: <em>Dreamscapes</em> by Isha Ghosh, Class of 2027. Acrylic, 2024.</p>
      </div>
    ),
    textHref: text("masthead"),
  },
  {
    label: "Table of Contents",
    content: (
      <div className="pp-toc">
        <h2>Table of Contents</h2>
        <ol>
          {[
            ["Editors’ Note", 1],
            [`“Hamartia” — Amelia Pai`, 2],
            [`“Underbrush” — Sitara Gopal`, 4],
            [`“The Approach” — Anonymous`, 5],
            [`“13 Ways of Looking at Dust” — Tima Steuck`, 6],
            [`“A Chaotic Friday” — Khushi Thakkar`, 9],
            ["About the Cover", 11],
            ["Contributor Bios", 12],
            ["Editors’ Bios", 13],
          ].map(([label, n]) => (
            <li key={label}>
              <a href={`#page-${(n as number) + 6}`}>
                <span>{label}</span>
                <span className="dots" aria-hidden="true" />
                <span><span className="visually-hidden">page </span>{n}</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    ),
    textHref: text("contents"),
  },
  { label: "Blank page", content: null },
  {
    label: "Editors’ Note",
    content: (
      <div className="pp-note">
        <h2>Editors&rsquo; Note</h2>
        {editorsNote.body.split(/\n\s*\n/).map((para, i) => (
          <p key={i} className={i === 0 ? "salutation" : undefined}><Rich text={para} /></p>
        ))}
        <p className="signoff">Dream on,<br />Aria Patel and Shreeya Kurapati</p>
        <Folio n={1} side="right" />
      </div>
    ),
    textHref: text("editors-note"),
  },
  {
    label: "“Hamartia” by Amelia Pai",
    content: (
      <>
        <PoemPage title="Hamartia" author="Amelia Pai">
          <Stanzas text={ham.slice(0, 3).join("\n\n")} />
        </PoemPage>
        <Folio n={2} side="left" />
      </>
    ),
    textHref: text("hamartia"),
  },
  {
    label: "“Hamartia”, continued",
    content: (
      <>
        <RunningHead>Hamartia</RunningHead>
        <PoemPage title="">
          <Stanzas text={ham.slice(3).join("\n\n")} />
        </PoemPage>
        <Folio n={3} side="right" />
      </>
    ),
    textHref: text("hamartia"),
  },
  {
    label: "“Underbrush” by Sitara Gopal",
    content: (
      <>
        <PoemPage title="Underbrush" author="Sitara Gopal">
          <Stanzas text={underbrush.body} />
        </PoemPage>
        <Folio n={4} side="left" />
      </>
    ),
    textHref: text("underbrush"),
  },
  {
    label: "“The Approach” by Anonymous",
    content: (
      <div className="pp-stacked">
        <h2 className="pp-title">The Approach</h2>
        <p className="pp-author">Anonymous</p>
        <div className="pp-lines wide"><Stanzas text={approach.body} /></div>
        <Folio n={5} side="right" />
      </div>
    ),
    textHref: text("the-approach"),
  },
  {
    label: "“13 Ways of Looking at Dust” by Tima Steuck",
    content: (
      <>
        <PoemPage title="13 Ways of Looking at Dust" epigraph="after Wallace Stevens" author="Tima Steuck">
          <DustSections from={0} to={5} />
        </PoemPage>
        <Folio n={6} side="left" />
      </>
    ),
    textHref: text("13-ways-of-looking-at-dust"),
  },
  {
    label: "“13 Ways of Looking at Dust”, continued",
    content: (
      <>
        <RunningHead>13 Ways of Looking at Dust</RunningHead>
        <PoemPage title=""><DustSections from={5} to={9} /></PoemPage>
        <Folio n={7} side="right" />
      </>
    ),
    textHref: text("13-ways-of-looking-at-dust"),
  },
  {
    label: "“13 Ways of Looking at Dust”, continued",
    content: (
      <>
        <RunningHead>13 Ways of Looking at Dust</RunningHead>
        <PoemPage title=""><DustSections from={9} to={13} /></PoemPage>
        <Folio n={8} side="left" />
      </>
    ),
    textHref: text("13-ways-of-looking-at-dust"),
  },
  {
    label: "“A Chaotic Friday” by Khushi Thakkar",
    content: (
      <div className="pp-prose">
        <h2 className="pp-title">A Chaotic Friday</h2>
        <p className="pp-author">Khushi Thakkar</p>
        {fri.slice(0, 4).map((para, i) => <p key={i}><Rich text={para} /></p>)}
        <Folio n={9} side="right" />
      </div>
    ),
    textHref: text("a-chaotic-friday"),
  },
  {
    label: "“A Chaotic Friday”, continued",
    content: (
      <div className="pp-prose">
        <RunningHead>A Chaotic Friday</RunningHead>
        {fri.slice(4).map((para, i) => <p key={i}><Rich text={para} /></p>)}
        <Folio n={10} side="left" />
      </div>
    ),
    textHref: text("a-chaotic-friday"),
  },
  {
    label: "About the Cover",
    content: (
      <div className="pp-prose pp-about-cover">
        <h2 className="pp-title">About the Cover</h2>
        <p><strong>Isha Ghosh</strong>{issue.cover.artistBio.replace(/^Isha Ghosh/, "")}</p>
        <p>{issue.cover.statement}</p>
        <Image src="/images/dreamscapes.jpg" alt={issue.cover.alt} width={1494} height={566} sizes="(max-width: 900px) 80vw, 35vw" />
        <p className="caption"><em>Dreamscapes</em> by Isha Ghosh, Class of 2027. Acrylic, 2024.</p>
        <Folio n={11} side="right" />
      </div>
    ),
    textHref: text("about-the-cover"),
  },
  {
    label: "Contributor Bios",
    content: (
      <div className="pp-prose pp-bios">
        <h2 className="pp-title">Contributor Bios</h2>
        {contributors.filter((c) => c.slug !== "isha-ghosh").map((c) => (
          <p key={c.slug}>
            <strong>{c.name}</strong>
            {c.bio.length ? <Rich text={c.bio[0].replace(c.name, "")} /> : ": a bio wasn\u2019t available for this issue."}
          </p>
        ))}
        <Folio n={12} side="left" />
      </div>
    ),
    textHref: text("contributors"),
  },
  {
    label: "Editors’ Bios",
    content: (
      <div className="pp-prose pp-bios">
        <h2 className="pp-title">Editors&rsquo; Bios</h2>
        {editors.slice().reverse().map((e) => {
          const lead = `${e.name} (Co-Editor-in-Chief)`;
          return (
            <p key={e.slug}>
              <strong>{lead}</strong>
              <Rich text={e.bio[0].replace(lead, "")} />
            </p>
          );
        })}
        <Folio n={13} side="right" />
      </div>
    ),
    textHref: text("editors"),
  },
  { label: "Back cover", tone: "navy", content: null },
];
