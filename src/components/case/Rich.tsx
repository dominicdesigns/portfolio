import { Fragment, type ReactNode } from "react";
import s from "./Case.module.css";

/* Tiny formatter for case-study copy, so the copy stays readable in the page files:
   **bold**, *italic*, __full-strength text colour__ (can hold bold), and "\n" for a line break (two for a blank line, as in the Framer text). */
function inline(text: string, key: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /__(.+?)__|\*\*(.+?)\*\*|\*(.+?)\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const k = `${key}-${i++}`;
    if (m[1] !== undefined)
      out.push(
        <span key={k} className={s.ink}>
          {inline(m[1], k)}
        </span>
      );
    else out.push(m[2] !== undefined ? <strong key={k}>{m[2]}</strong> : <em key={k}>{m[3]}</em>);
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export default function Rich({ children }: { children: string }) {
  const lines = children.split("\n");
  return (
    <>
      {lines.map((line, i) => (
        <Fragment key={i}>
          {i > 0 && <br />}
          {inline(line, String(i))}
        </Fragment>
      ))}
    </>
  );
}
