import { ImageResponse } from "next/og";
import { site } from "@/data/site";
import { formatDate, getPost, getPosts } from "@/lib/posts";

export const alt = "Thought by Olmo Biancardi";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }));
}

export default async function ArticleImage({ params }: { params: Promise<{ slug: string }> }) {
  const post = await getPost((await params).slug);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#f8f6f1",
          color: "#1d1c1a",
        }}
      >
        <div style={{ fontSize: 30, color: "#5e5b54" }}>{site.name}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 64, fontWeight: 600, letterSpacing: -1, lineHeight: 1.15 }}>
            {post?.title ?? site.name}
          </div>
          {post && <div style={{ fontSize: 30, color: "#5e5b54", marginTop: 24 }}>{formatDate(post.date)}</div>}
        </div>
      </div>
    ),
    size,
  );
}
