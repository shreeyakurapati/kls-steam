"use client";

import { useEffect, useId, useState } from "react";

interface Entry { id: number; text: string; at: string }
const KEY = "kls-dreams";

/** A private notebook for the reader's own answer to the issue's prompt.
 *  Entries never leave the reader's device: they are kept in this browser only. */
export function DreamJournal({ prompt }: { prompt: string }) {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [text, setText] = useState("");
  const [status, setStatus] = useState("");
  const id = useId();

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setEntries(JSON.parse(raw));
    } catch {}
  }, []);

  const save = (next: Entry[]) => {
    setEntries(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {}
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const t = text.trim();
    if (!t) {
      setStatus("Write a few words first. Even a fragment of a dream counts.");
      return;
    }
    save([{ id: Date.now(), text: t, at: new Date().toISOString() }, ...entries]);
    setText("");
    setStatus("Saved to your dream notebook on this device.");
  };

  return (
    <div className="dream-box">
      <form onSubmit={onSubmit}>
        <label htmlFor={id}>{prompt}</label>
        <p className="help" id={`${id}-help`}>
          Your answer stays in this browser only. Nobody else can see it, and nothing is uploaded.
        </p>
        <textarea
          id={id}
          aria-describedby={`${id}-help`}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Last night I was walking on a street where the streetlights blinked out one by one..."
        />
        <div className="btn-row" style={{ marginTop: "1rem", alignItems: "center" }}>
          <button type="submit" className="btn btn-solid">Keep this dream</button>
          <p role="status" aria-live="polite" style={{ margin: 0, color: "var(--muted)" }}>{status}</p>
        </div>
      </form>
      {entries.length > 0 && (
        <>
          <h3 style={{ marginTop: "2rem" }}>Your notebook</h3>
          <ul className="dream-list">
            {entries.map((en) => (
              <li key={en.id}>
                <div>
                  <time dateTime={en.at}>{new Date(en.at).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })}</time>
                  <span style={{ whiteSpace: "pre-wrap" }}>{en.text}</span>
                </div>
                <button
                  type="button"
                  className="link-btn"
                  onClick={() => {
                    save(entries.filter((x) => x.id !== en.id));
                    setStatus("Dream let go.");
                  }}
                >
                  Forget<span className="visually-hidden"> this dream</span>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
