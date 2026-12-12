import Link from "next/link";
import { formatDate, type PostMeta } from "@/lib/posts";
import styles from "./ArticleList.module.css";

export function ArticleList({ posts, showDescription = true }: { posts: PostMeta[]; showDescription?: boolean }) {
  return (
    <ol className={styles.list}>
      {posts.map((post) => (
        <li key={post.slug} className={styles.item}>
          <time dateTime={post.date} className={`meta ${styles.date}`}>
            {formatDate(post.date, "short")}
          </time>
          <div>
            <Link href={`/thoughts/${post.slug}`} className={styles.title}>
              {post.title}
            </Link>
            {post.draft && <span className={`meta ${styles.draft}`}> Draft</span>}
            {showDescription && post.description && <p className={styles.description}>{post.description}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}
