import { ArticleList } from "@/components/ArticleList";
import { getPosts } from "@/lib/posts";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Thoughts",
  description: "Essays, notes and questions about technology, philosophy and life.",
  path: "/thoughts",
});

export default function ThoughtsPage() {
  const posts = getPosts();

  return (
    <>
      <header className="page-header">
        <h1>Thoughts</h1>
        <p>
          Essays, short notes and open questions about technology, philosophy and life. Some are finished, most are
          me thinking out loud.
        </p>
      </header>

      {posts.length > 0 ? (
        <ArticleList posts={posts} />
      ) : (
        <p>
          Nothing published yet. New pieces will appear here, newest first. You can follow along with the{" "}
          <a href="/rss.xml">RSS feed</a>.
        </p>
      )}
    </>
  );
}
