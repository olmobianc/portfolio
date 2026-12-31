import type { Role } from "@/data/career";
import type { ReactNode } from "react";
import styles from "./Experience.module.css";

/** Renders plain text, turning [label](https://…) into links. */
function withLinks(text: string): ReactNode[] {
  return text.split(/(\[[^\]]+\]\(https?:\/\/[^)\s]+\))/).map((part, i) => {
    const m = /^\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)$/.exec(part);
    return m ? (
      <a key={i} href={m[2]}>
        {m[1]}
      </a>
    ) : (
      part
    );
  });
}

export function Experience({ role, id, headingLevel = 3 }: { role: Role; id?: string; headingLevel?: 2 | 3 }) {
  const Heading = `h${headingLevel}` as const;
  return (
    <article id={id} className={styles.role}>
      <header className={`entry-header ${styles.header}`}>
        <Heading className={styles.company}>
          {role.url ? <a href={role.url}>{role.company}</a> : role.company}
        </Heading>
        <p className="meta">
          {role.title} · {role.location} ·{" "}
          <span className={styles.dates}>
            {role.start} – {role.end}
          </span>
        </p>
      </header>
      <div className="stack">
        {role.summary.map((paragraph) => (
          <p key={paragraph}>{withLinks(paragraph)}</p>
        ))}
      </div>
      {role.details && (
        <ul className={styles.details}>
          {role.details.map((d) => (
            <li key={d}>{withLinks(d)}</li>
          ))}
        </ul>
      )}
      {role.stack && <p className={`meta ${styles.stack}`}>{role.stack.join(", ")}</p>}
    </article>
  );
}
