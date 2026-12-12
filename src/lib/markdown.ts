import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeSlug from "rehype-slug";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeStringify from "rehype-stringify";

/* Minimal hast shapes, enough for the two small transforms below. */
type HastNode = {
  type: string;
  tagName?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
  value?: string;
};

function walk(node: HastNode, fn: (node: HastNode) => void) {
  fn(node);
  node.children?.forEach((child) => walk(child, fn));
}

/**
 * - The page owns the only <h1>, so demote any heading written as "#".
 * - An image alone in a paragraph with a title becomes a <figure> with a caption:
 *   ![Alt text](/images/thoughts/photo.jpg "Caption shown under the image")
 * - Images load lazily.
 */
function rehypeEditorial() {
  return (tree: HastNode) => {
    walk(tree, (node) => {
      if (node.type !== "element") return;
      if (node.tagName === "h1") node.tagName = "h2";
      if (node.tagName === "img") {
        node.properties = { ...node.properties, loading: "lazy", decoding: "async" };
      }
      if (node.tagName === "p" && node.children) {
        const meaningful = node.children.filter((c) => !(c.type === "text" && !c.value?.trim()));
        const only = meaningful[0];
        if (meaningful.length === 1 && only?.tagName === "img") {
          const caption = only.properties?.title;
          node.tagName = "figure";
          node.children = [only];
          if (typeof caption === "string" && caption.length > 0) {
            delete only.properties?.title;
            node.children.push({
              type: "element",
              tagName: "figcaption",
              properties: {},
              children: [{ type: "text", value: caption }],
            });
          }
        }
      }
    });
  };
}

const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  // Raw HTML is intentionally not passed through. This also strips HTML comments,
  // so <!-- TODO --> notes in content never reach visitors.
  .use(remarkRehype)
  .use(rehypeSlug)
  .use(rehypeEditorial)
  .use(rehypePrettyCode, {
    theme: { light: "github-light", dark: "github-dark" },
    keepBackground: false,
    defaultLang: "plaintext",
  })
  .use(rehypeStringify);

export async function markdownToHtml(markdown: string): Promise<string> {
  const file = await processor.process(markdown);
  return String(file);
}
