import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { markdownToHtml } from "@/lib/markdown";
import { pageMetadata } from "@/lib/metadata";
import venice from "../../../public/images/venice-lagoon.jpg";

export const metadata = pageMetadata({
  title: "Story",
  description: "Where I come from, what drives me and who I'm becoming.",
  path: "/story",
});

export default async function StoryPage() {
  const source = fs.readFileSync(path.join(process.cwd(), "src/content/story.md"), "utf8");
  const html = await markdownToHtml(source);

  return (
    <article>
      <header className="page-header">
        <h1>Story</h1>
        <p>Where I come from, what drives me and who I&apos;m becoming. A living essay, updated as things change.</p>
      </header>

      <figure className="page-figure">
        <Image
          src={venice}
          alt="The Venice skyline silhouetted against an orange sunset across the lagoon, with a motorboat passing between wooden channel markers"
          sizes="(min-width: 46rem) 42rem, 100vw"
          placeholder="blur"
          priority
        />
      </figure>

      <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
    </article>
  );
}
