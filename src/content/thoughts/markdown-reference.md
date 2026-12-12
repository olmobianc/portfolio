---
title: "Markdown reference"
date: 2026-12-12
description: "Every element a thought can use. Visible only in development."
topic: "Meta"
draft: true
---

This page exists to check typography while writing. It is a draft, so it never appears in a production build. Paragraphs are separated by a blank line, and *italic*, **bold**, `inline code` and [links](https://example.com) work as expected.

## Headings

Use `##` for sections and `###` for subsections. The title is the page's only top-level heading.

### A subsection

Short notes can skip headings entirely.

## Quotes and lists

> A blockquote, for quoting someone else. Attribute it in the line that follows.

- An unordered list
- With a second item
  - And a nested one

1. An ordered list
2. Second step

## Code

```ts
type Post = { title: string; date: string };

export function latest(posts: Post[]): Post | undefined {
  return [...posts].sort((a, b) => b.date.localeCompare(a.date))[0];
}
```

## Tables

| Thing | Value | Note |
| --- | ---: | --- |
| First | 18% | Right-aligned numbers |
| Second | 25% | Tables scroll on small screens |

## Images

Put images in `public/images/thoughts/` and write a caption as the image title:

![A person sitting on a rock above a mountain stream](/images/waterfall.jpg "Captions come from the quoted title.")

---

A horizontal rule (`---`) marks a pause.
