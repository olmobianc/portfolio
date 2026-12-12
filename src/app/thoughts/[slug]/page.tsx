import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, getPost, getPosts } from "@/lib/posts";
import { jsonLdString } from "@/lib/metadata";
import { site } from "@/data/site";
import styles from "./article.module.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return {};
  const url = `/thoughts/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url,
      siteName: site.name,
      publishedTime: post.date,
      authors: [site.name],
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.description },
  };
}

export default async function ArticlePage({ params }: Props) {
  const post = await getPost((await params).slug);
  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    url: `${site.url}/thoughts/${post.slug}`,
    author: { "@type": "Person", name: site.name, url: site.url },
  };

  const meta = [formatDate(post.date), post.topic, `${post.readingMinutes} min read`].filter(Boolean);

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
      <p className={`meta ${styles.back}`}>
        <Link href="/thoughts">← Thoughts</Link>
      </p>
      <header className={styles.header}>
        <h1>{post.title}</h1>
        {post.description && <p className={styles.description}>{post.description}</p>}
        <p className="meta">
          <time dateTime={post.date}>{meta[0]}</time>
          {meta.slice(1).map((m) => ` · ${m}`)}
          {post.draft && <span className={styles.draft}> · Draft</span>}
        </p>
      </header>
      <div className="prose" dangerouslySetInnerHTML={{ __html: post.html }} />
      <footer className={`meta ${styles.footer}`}>
        <Link href="/thoughts">← All thoughts</Link>
        <a href={`mailto:${site.email}?subject=${encodeURIComponent(`Re: ${post.title}`)}`}>Reply by email</a>
      </footer>
    </article>
  );
}
