import { ArticleList } from "@/components/ArticleList";
import { getPosts } from "@/lib/posts";
import { pageMetadata } from "@/lib/metadata";

const description = "Essays, short notes and open questions about technology, philosophy and life. Some are finished, most are me thinking out loud.";
export const metadata = pageMetadata({
  title: "Thoughts",
  description,
  path: "/showcase/thoughts",
});

export default function ThoughtsPage() {
  const posts = getPosts();
  return (
    <>
      <header className="page-header">
        <h1>Thoughts</h1>
        <p>{description}</p>
      </header>
      {posts.length > 0 ? (
        <ArticleList posts={posts} />
      ) : (
        <p>
          Nothing published yet. New pieces will appear here, newest first. You
          can follow along with the <a href="/rss.xml">RSS feed</a>.
        </p>
      )}
    </>
  );
}
