import type { Piece } from "@/content/issue";
import { Rich } from "./Rich";

export function Stanzas({ text }: { text: string }) {
  const stanzas = text.split(/\n\s*\n/);
  return (
    <>
      {stanzas.map((stanza, si) => (
        <p className="stanza" key={si}>
          {stanza.split("\n").map((line, li) => {
            const indented = /^\s{2,}/.test(line);
            return (
              <span key={li} className={indented ? "line indent" : "line"}>
                <Rich text={line.trim()} />
              </span>
            );
          })}
        </p>
      ))}
    </>
  );
}

export function PieceBody({ piece }: { piece: Piece }) {
  if (piece.kind === "poem") {
    return (
      <div className="poem">
        {piece.sections ? (
          piece.sections.map((s) => (
            <section className="section" key={s.label} aria-label={`Section ${s.label}`}>
              <span className="section-num" aria-hidden="true">{s.label}</span>
              <Stanzas text={s.body} />
            </section>
          ))
        ) : (
          <Stanzas text={piece.body} />
        )}
      </div>
    );
  }
  return (
    <div className="prose">
      {piece.body.split(/\n\s*\n/).map((para, i) => (
        <p key={i}>
          <Rich text={para} />
        </p>
      ))}
      {piece.signoff && (
        <p className="signoff">
          {piece.signoff.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </p>
      )}
    </div>
  );
}
