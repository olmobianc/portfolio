import Image from "next/image";

import styles from "./Gallery.module.css";

export type Project = {
  kind: "Website" | "Game";
  stack?: string[];
  /** Tighter artwork for the portrait cards on the Showcase overview. */
  cover?: string;
  shortTitle?: string;
  title: string;
  description: string;
  href: string;
  image: string;
  icon?: boolean;
};

export function TechTags({ stack }: { stack?: string[] }) {
  if (!stack?.length) return null;
  return (
    <ul aria-label="Technologies" className={styles.tags}>
      {stack.map((name) => (
        <li key={name}>{name}</li>
      ))}
    </ul>
  );
}

export function Gallery({ projects }: { projects: Project[] }) {
  return (
    <div className={styles.grid}>
      {projects.map(({ title, description, href, image, icon, stack }) => (
        <a key={href} href={href} className={styles.card}>
          <div className={styles.preview}>
            <Image
              src={image}
              alt=""
              fill
              className={icon ? styles.icon : undefined}
              sizes={
                projects.length === 1
                  ? "(max-width: 719px) calc(100vw - 48px), 672px"
                  : "(max-width: 699px) calc(100vw - 48px), 326px"
              }
            />
            <span aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
              >
                <path d="M5 19 19 5M6 5h13v13" />
              </svg>
            </span>
          </div>
          <h2>{title}</h2>
          <p>{description}</p>
          <TechTags stack={stack} />
        </a>
      ))}
    </div>
  );
}
