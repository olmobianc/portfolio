import Image from "next/image";
import Link from "next/link";
import { ArticleList } from "@/components/ArticleList";
import { getPosts } from "@/lib/posts";
import { jsonLdString, personJsonLd } from "@/lib/metadata";
import portrait from "../../public/images/olmo.jpg";
import styles from "./page.module.css";

const sections = [
  {
    href: "/story",
    title: "Story",
    description: "Where I come from, what drives me and who I'm becoming.",
  },
  {
    href: "/thoughts",
    title: "Thoughts",
    description: "Ideas, observations and questions about technology, philosophy and life.",
  },
  {
    href: "/career",
    title: "Career",
    description: "My professional journey, the things I've built and the problems I've worked on.",
  },
];

export default function Home() {
  const recent = getPosts().slice(0, 3);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(personJsonLd()) }} />

      <section className={styles.intro} aria-labelledby="intro-title">
        <Image
          src={portrait}
          alt="Olmo smiling on a balcony above the Grand Canal in Venice at dusk"
          width={88}
          height={88}
          priority
          placeholder="blur"
          className={styles.portrait}
        />
        <h1 id="intro-title">Hey, I&apos;m Olmo.</h1>
        <div className="stack">
          <p>
            I&apos;m an Italian software engineer and founder based in Sydney, Australia. I build software, explore
            ideas and enjoy understanding how things work.
          </p>
          <p>
            I currently work at <Link href="/career">Squiz</Link>, building technology for enterprise and government
            organisations, while independently building <Link href="/career#hobbymate">HobbyMate</Link>.
          </p>
          <p>
            This website is a place to share my story, document my thoughts and keep track of the things I&apos;ve
            built along the way.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="sections-title">
        <h2 id="sections-title" className="section-title">
          On this site
        </h2>
        <ul className={styles.sections}>
          {sections.map((s) => (
            <li key={s.href}>
              <Link href={s.href} className={styles.sectionLink}>
                {s.title}
              </Link>
              <p className={styles.sectionDescription}>{s.description}</p>
            </li>
          ))}
        </ul>
      </section>

      {recent.length > 0 && (
        <section className="section" aria-labelledby="recent-title">
          <h2 id="recent-title" className="section-title">
            Recent thoughts
          </h2>
          <ArticleList posts={recent} showDescription={false} />
        </section>
      )}
    </>
  );
}
