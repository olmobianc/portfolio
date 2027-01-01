import Image from "next/image";
import type { Project } from "@/components/Gallery";
import { games, websites } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";
import styles from "./overview.module.css";

const description = "Explore the websites, apps and games I’ve built.";
export const metadata = pageMetadata({
  title: "Showcase",
  description,
  path: "/showcase/overview",
});

const projects: Project[] = [...games, ...websites];

export default function Overview() {
  return (
    <>
      <header className="page-header">
        <h1>Showcase</h1>
        <p>{description}</p>
      </header>
      <ul className={styles.grid}>
        {projects.map(({ href, title, shortTitle, kind, image, cover, icon }) => (
          <li key={href}>
            <a className={styles.card} href={href}>
              <span className={styles.art}>
                <Image
                  src={cover ?? image}
                  alt=""
                  fill
                  className={icon ? styles.icon : undefined}
                  sizes="(max-width: 599px) calc(100vw - 48px), 211px"
                />
                <span className={styles.caption}>
                  <span className={styles.kind}>{kind}</span>
                  <span className={styles.title}>{shortTitle ?? title}</span>
                </span>
                <span className={styles.arrow} aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M3 10h14m-6-6 6 6-6 6" />
                  </svg>
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
