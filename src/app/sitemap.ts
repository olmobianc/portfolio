import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { getPosts } from "@/lib/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/story", "/showcase/overview", "/showcase/websites", "/showcase/websites/hopin", "/showcase/games", "/showcase/thoughts", "/career"].map((path) => ({ url: `${site.url}${path}` }));
  const posts = getPosts().map((post) => ({
    url: `${site.url}/thoughts/${post.slug}`,
    lastModified: post.date,
  }));
  return [...pages, ...posts];
}
