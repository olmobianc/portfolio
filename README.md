# olmo biancardi

My personal website: story, thoughts and career.

Built with Next.js (App Router), TypeScript and plain CSS. Every page is static. No database, CMS, component library or analytics.

## Develop

```bash
npm install
npm run dev          # http://localhost:3000, drafts visible
npm run check        # typecheck + lint + production build
```

Node 20.9 or newer.

## Where things live

```
src/
  app/                 routes: /, /story, /thoughts, /thoughts/[slug], /career
                       plus sitemap.xml, robots.txt, rss.xml, Open Graph images
  components/          Header, Footer, ArticleList, Experience
  content/
    story.md           the Story page
    thoughts/          one Markdown file per thought
  data/
    site.ts            name, email, links, navigation, résumé path
    career.ts          roles, HobbyMate, education, toolkit
  lib/                 Markdown pipeline, post loading, metadata helpers
public/images/         photos
```

Content and personal details are kept apart from presentation. To change a link, a job or a sentence, edit `src/data` or `src/content`, not the components.

## Publish a thought

1. Copy `src/content/thoughts/_template.md` to `src/content/thoughts/your-slug.md`. The file name becomes the URL: `/thoughts/your-slug`.
2. Fill in the frontmatter:

   ```yaml
   ---
   title: "What tennis teaches me about improvement"
   date: 2027-01-15            # YYYY-MM-DD
   description: "Optional one-line summary for the index, RSS and link previews."
   topic: "Life"               # optional
   order: 1                    # optional: pin to a position in the list (1 = first)
   draft: true                 # remove this line to publish
   ---
   ```

3. Write in Markdown. Headings (`##`), lists, quotes, tables, code blocks with syntax highlighting and links all work. For an image with a caption, put the file in `public/images/thoughts/` and write:
   `![Alt text](/images/thoughts/photo.jpg "Caption")`
4. Run `npm run dev` to preview. Drafts show up locally with a "Draft" label.
5. Delete the `draft: true` line, commit and push. The thought appears on /thoughts, the homepage, the RSS feed and the sitemap.

Files starting with `_` are never published. HTML comments (`<!-- TODO -->`) are removed when the site is built, so private notes can stay in the content.

## Deploy (Vercel)

1. Import the GitHub repository at vercel.com/new. Vercel detects Next.js, so no configuration is needed.
2. Once the domain is chosen, set the environment variable `NEXT_PUBLIC_SITE_URL=https://your-domain` in the Vercel project. It is used for canonical URLs, the sitemap, RSS and Open Graph images. Without it, the site uses the Vercel production URL.
3. Add the domain under Project → Settings → Domains and follow the DNS instructions.

Every push to `main` deploys to production. Other branches get preview URLs.

## Résumé

`site.resumePath` in `src/data/site.ts` is `null`, so no résumé link is shown. To add one, put a version without phone number or address in `public/` and set the path, for example `"/olmo-biancardi-resume.pdf"`.

## History

The previous site (2020–21, Webpack, Firebase contact form, Google Maps) is preserved at the git tag `legacy-webpack-site`.
