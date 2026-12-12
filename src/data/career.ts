/**
 * Career data. Source of truth: Olmo's CV.
 * Do not inflate titles or invent metrics. Every number here comes from the CV.
 */

export type Role = {
  company: string;
  title: string;
  start: string;
  end: string;
  location: string;
  url?: string;
  /** Short paragraphs of prose. */
  summary: string[];
  /** Optional concrete details, kept short. */
  details?: string[];
  stack?: string[];
};

export const introduction: string[] = [
  "I'm a software engineer with over six years of experience building and deploying software for enterprise customers, usually working directly with the people who will use it.",
  "Most of my work sits where engineering meets the customer: technical discovery, solution architecture, product decisions and then the hands-on work of shipping it. Lately that has meant AI-powered applications, retrieval-augmented generation and taking products from zero to one.",
  "I'm a product geek at heart and an advocate of Jobs to be Done theory. I want to understand the how and why behind the products people use, so that what I build solves a real problem for the people using it.",
  "Before Squiz I worked in digital product management at L'Oréal Luxe Italy, and before that as a front-end developer at Deloitte, both in Milan. Today, alongside Squiz, I'm building HobbyMate as its only founder and engineer.",
];

export const hobbymate: Role = {
  company: "HobbyMate",
  title: "Founder & Engineer",
  start: "Feb 2026",
  end: "Present",
  location: "Sydney",
  // TODO(olmo): add the live product URL once it's public, e.g. url: "https://…"
  summary: [
    "HobbyMate is a location-based skill-exchange platform. The idea is simple: people near you know things you want to learn, and you know things they want to learn. HobbyMate helps them find each other through shared interests and hobbies.",
    "I founded it and built it from zero to one on my own. That means owning the product vision, roadmap and go-to-market strategy as much as the solution architecture, the database design and the full-stack code, then deploying it, monitoring it in production and watching how people actually use it.",
    "Some of the more interesting engineering is in the map: geolocation-based matching to surface relevant people nearby, and map clustering so a dense city still reads clearly.",
  ],
  stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Mapbox GL", "Vercel"],
};

export const roles: Role[] = [
  {
    company: "Squiz",
    title: "Software Engineer",
    start: "Apr 2022",
    end: "Present",
    location: "Sydney",
    url: "https://www.squiz.net",
    summary: [
      "At Squiz I work directly with enterprise and government customers, more than ten so far, including Gilbert + Tobin, the Parliament of New South Wales and Macquarie University. The job is to turn complicated business requirements into technical solutions and then into production software. Much of it is for government and higher education, where platforms are public-facing and high-stakes, so accessibility and security are part of the brief, not an afterthought.",
      "I shipped a hybrid RAG conversational search product in React and TypeScript, with multi-turn conversations, WebSocket streaming and source citations. It's now used in six customer implementations and increased search engagement by 18%.",
      "I've also helped shape the digital experience at Stanford University, Squiz's largest global client. I led the architecture of an AI-enabled solution for its legacy component system, which cut the time editors need to deploy new components by 25%.",
    ],
    details: [
      "Drove adoption of AI-assisted engineering workflows across enterprise projects and presented the practices to 30 engineers.",
      "Built AI-native developer workflows with Figma MCP and Atlassian Rovo, bringing design-to-code automation and requirement retrieval into everyday tooling.",
    ],
    stack: ["TypeScript", "React", "Node.js", "Python", "FastAPI", "RAG", "MCP", "WebSockets"],
  },
  {
    company: "L'Oréal",
    title: "Product Manager",
    start: "Dec 2020",
    end: "Feb 2022",
    location: "Milan",
    summary: [
      "I owned digital product and technology initiatives across L'Oréal Luxe Italy's direct-to-consumer e-commerce portfolio, including Kiehl's, Lancôme and Yves Saint Laurent, reporting directly to the Luxe Director.",
      "I launched Quick Add to Cart, which increased conversion rates by 5% and was later adopted in five other European markets. I also ran digital operations for sites with roughly 10 million visits a year.",
    ],
  },
  {
    company: "Deloitte",
    title: "Front End Developer",
    start: "Dec 2019",
    end: "Jun 2020",
    location: "Milan",
    summary: [
      "Built front-end features for multi-brand B2C e-commerce replatforming projects for Italian fashion and luxury clients, on Salesforce B2C Commerce Cloud.",
    ],
  },
];

export const education = {
  school: "Politecnico di Milano",
  degree: "B.Sc. Engineering of Computing Systems",
  start: "2015",
  end: "2019",
  location: "Milan",
};

/** Grouped, not graded. Rendered as plain prose lines, not a dashboard. */
export const toolkit: { area: string; items: string }[] = [
  { area: "Languages & frameworks", items: "TypeScript, JavaScript, React, Next.js, Node.js, Python, FastAPI" },
  { area: "AI", items: "LLM integration, RAG, MCP, semantic search, embeddings" },
  { area: "Data & APIs", items: "PostgreSQL, SQL, Prisma, REST, WebSockets" },
  { area: "Delivery", items: "CI/CD, Docker, Vercel, production monitoring" },
  { area: "Ways of working", items: "Technical discovery, solution architecture, working with customers" },
];
