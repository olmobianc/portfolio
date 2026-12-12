import { Experience } from "@/components/Experience";
import { education, hobbymate, introduction, roles, toolkit } from "@/data/career";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import styles from "./career.module.css";

export const metadata = pageMetadata({
  title: "Career",
  description:
    "Software engineer with over six years of building enterprise software with customers, from RAG search at Squiz to founding HobbyMate.",
  path: "/career",
});

export default function CareerPage() {
  return (
    <>
      <header className="page-header">
        <h1>Career</h1>
      </header>

      <div className="stack">
        {introduction.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>

      <section className="section" id="hobbymate" aria-labelledby="building-title">
        <h2 id="building-title" className="section-title">
          Building
        </h2>
        <Experience role={hobbymate} />
      </section>

      <section className="section" aria-labelledby="experience-title">
        <h2 id="experience-title" className="section-title">
          Experience
        </h2>
        {roles.map((role) => (
          <Experience key={role.company} role={role} />
        ))}
      </section>

      <section className="section" aria-labelledby="education-title">
        <h2 id="education-title" className="section-title">
          Education
        </h2>
        <h3 className={styles.school}>{education.school}</h3>
        <p className="meta">
          {education.degree} · {education.location} · {education.start} – {education.end}
        </p>
      </section>

      <section className="section" aria-labelledby="toolkit-title">
        <h2 id="toolkit-title" className="section-title">
          What I work with
        </h2>
        <dl className={styles.toolkit}>
          {toolkit.map(({ area, items }) => (
            <div key={area}>
              <dt className="meta">{area}</dt>
              <dd>{items}</dd>
            </div>
          ))}
        </dl>
      </section>

      <p className={`meta ${styles.closing}`}>
        {site.resumePath && (
          <>
            <a href={site.resumePath}>Download my résumé (PDF)</a>
            {" · "}
          </>
        )}
        <a href={site.social.linkedin}>LinkedIn</a>
        {" · "}
        <a href={`mailto:${site.email}`}>{site.email}</a>
      </p>
    </>
  );
}
