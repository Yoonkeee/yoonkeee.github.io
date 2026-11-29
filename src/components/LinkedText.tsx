import type { ReactNode } from "react";
import type { InlineLink } from "@/data/portfolio";

type LinkedTextProps = {
  text: string;
  /** Phrases in `text` that become links in place. */
  links?: readonly InlineLink[];
  /** Phrases in `text` set in bold in place, like the bold phrases of the resume PDF. */
  strong?: readonly string[];
};

type Mark = { phrase: string; render: (key: number) => ReactNode };

export function LinkedText({ text, links = [], strong = [] }: LinkedTextProps) {
  const marks: Mark[] = [
    ...links.map((link) => ({
      phrase: link.text,
      render: (key: number) => (
        <a key={key} href={link.href}>
          {link.text}
        </a>
      ),
    })),
    ...strong.map((phrase) => ({ phrase, render: (key: number) => <strong key={key}>{phrase}</strong> })),
  ];
  const placed = marks
    .map((mark) => ({ ...mark, start: text.indexOf(mark.phrase) }))
    .filter((mark) => mark.start >= 0)
    .sort((a, b) => a.start - b.start);

  const parts: ReactNode[] = [];
  let cursor = 0;
  for (const mark of placed) {
    if (mark.start < cursor) continue;
    parts.push(text.slice(cursor, mark.start), mark.render(mark.start));
    cursor = mark.start + mark.phrase.length;
  }
  if (parts.length === 0) return text;

  return (
    <>
      {parts}
      {text.slice(cursor)}
    </>
  );
}
