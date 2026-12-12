/**
 * Single source of truth for personal details, navigation and links.
 * Change things here, not in components.
 */

function resolveSiteUrl(): string {
  // Set NEXT_PUBLIC_SITE_URL once the real domain exists (e.g. https://example.com).
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  // Vercel provides this automatically for production deployments.
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return "http://localhost:3000";
}

export const site = {
  name: "Olmo Biancardi",
  shortName: "Olmo",
  url: resolveSiteUrl(),
  locale: "en_AU",
  description:
    "Olmo Biancardi is an Italian software engineer and founder in Sydney. Story, thoughts and the things he has built.",
  location: "Sydney, Australia",
  jobTitle: "Software Engineer",
  email: "olmo1995@gmail.com",
  /**
   * Public résumé. Leave null until a version without private details
   * (phone number, home address) is placed in /public and approved.
   * Example: "/olmo-biancardi-resume.pdf"
   */
  resumePath: null as string | null,
  nav: [
    { href: "/story", label: "Story" },
    { href: "/thoughts", label: "Thoughts" },
    { href: "/career", label: "Career" },
  ],
  social: {
    github: "https://github.com/olmobianc",
    linkedin: "https://www.linkedin.com/in/olmobiancardi",
  },
} as const;
