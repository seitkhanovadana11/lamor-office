import { Fragment } from "react";

type Part = string | { it: string };
type Token = { br: true } | { word: string; italic: boolean };

/**
 * Renders text split into masked words on the server — no layout shift,
 * no client-side DOM splitting. Use `{ it: "..." }` for italic serif accents
 * and "\n" for a line break.
 */
export function SplitWords({ parts }: { parts: Part[] }) {
  const tokens: Token[] = [];
  for (const part of parts) {
    const italic = typeof part !== "string";
    const text = typeof part === "string" ? part : part.it;
    for (const seg of text.split(/(\n)/)) {
      if (seg === "\n") tokens.push({ br: true });
      else seg.split(/[ \t]+/).filter(Boolean).forEach((word) => tokens.push({ word, italic }));
    }
  }

  return (
    <>
      {tokens.map((t, i) => {
        if ("br" in t) return <br key={i} />;
        const next = tokens[i + 1];
        const space = next && !("br" in next) ? " " : "";
        return (
          <Fragment key={i}>
            <span className="sw">
              <span className={t.italic ? "it" : undefined}>{t.word}</span>
            </span>
            {space}
          </Fragment>
        );
      })}
    </>
  );
}
