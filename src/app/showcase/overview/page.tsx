import Image from "next/image";
import { TechTags, type Project } from "@/components/Gallery";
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
      <div className={styles.grid}>
        {projects.map(
          ({ href, title, shortTitle, image, icon, focus, stack }) => (
            <div key={href}>
              <a className={styles.card} href={href} aria-label={title}>
                <Image
                  src={image}
                  alt=""
                  fill
                  style={{ objectPosition: focus }}
                  className={icon ? styles.icon : undefined}
                  sizes="(max-width: 699px) 100vw, (max-width: 1296px) 30vw, 387px"
                />
                <h2>{shortTitle ?? title}</h2>
                <span aria-hidden="true">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  >
                    <path d="M3 10h14m-6-6 6 6-6 6" />
                  </svg>
                </span>
              </a>
              <TechTags stack={stack} />
            </div>
          ),
        )}
      </div>
    </>
  );
}
