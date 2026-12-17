import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { markdownToHtml } from "./markdown";

const POSTS_DIR = path.join(process.cwd(), "src/content/thoughts");

export type PostMeta = {
  slug: string;
  title: string;
  /** ISO date, YYYY-MM-DD */
  date: string;
  /** Date plus optional time ("2026-12-13T16:44"), used to order posts published on the same day. */
  published: string;
  description?: string;
  topic?: string;
  draft: boolean;
  readingMinutes: number;
};

export type Post = PostMeta & { html: string };

/** Drafts are visible while running `npm run dev`, never in a production build. */
const showDrafts = process.env.NODE_ENV === "development";

/** Accepts YYYY-MM-DD, or YYYY-MM-DDTHH:MM (no timezone) to order posts within a day. */
function toIsoDateTime(value: unknown, file: string): string {
  if (value instanceof Date) return value.toISOString().slice(0, 16);
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2})?$/.test(value)) {
    return value.length === 10 ? `${value}T00:00` : value;
  }
  throw new Error(`${file}: "date" must be written as YYYY-MM-DD or YYYY-MM-DDTHH:MM`);
}

function optionalString(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

function readingMinutes(text: string): number {
  const words = text.replace(/```[\s\S]*?```/g, " ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 230));
}

function readFile(fileName: string): { meta: PostMeta; body: string } {
  const slug = fileName.replace(/\.md$/, "");
  const raw = fs.readFileSync(path.join(POSTS_DIR, fileName), "utf8");
  const { data, content } = matter(raw);
  const title = optionalString(data.title);
  if (!title) throw new Error(`${fileName}: missing "title" in frontmatter`);
  const published = toIsoDateTime(data.date, fileName);

  return {
    meta: {
      slug,
      title,
      date: published.slice(0, 10),
      published,
      description: optionalString(data.description),
      topic: optionalString(data.topic),
      draft: data.draft === true,
      readingMinutes: readingMinutes(content),
    },
    body: content,
  };
}

function postFiles(): string[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  // Files starting with "_" are templates and never published.
  return fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith(".md") && !f.startsWith("_"));
}

export function getPosts(): PostMeta[] {
  return postFiles()
    .map((f) => readFile(f).meta)
    .filter((p) => showDrafts || !p.draft)
    .sort(comparePosts);
}

/** Most recently published first, then by title. */
function comparePosts(a: PostMeta, b: PostMeta): number {
  return b.published.localeCompare(a.published) || a.title.localeCompare(b.title);
}

export async function getPost(slug: string): Promise<Post | null> {
  const fileName = `${slug}.md`;
  if (!postFiles().includes(fileName)) return null;
  const { meta, body } = readFile(fileName);
  if (meta.draft && !showDrafts) return null;
  return { ...meta, html: await markdownToHtml(body) };
}

export function formatDate(iso: string, style: "long" | "short" = "long"): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: style === "long" ? "long" : "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
