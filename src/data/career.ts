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
  /** Short paragraphs of prose. Inline links use [text](https://…). */
  summary: string[];
  /** Optional concrete details, kept short. */
  details?: string[];
  stack?: string[];
};

export const introduction: string[] = [
  "I'm a software engineer with over six years of experience building and deploying software for enterprise customers, usually working directly with the people who will use it.",
  "Most of my work sits where engineering meets the customer: technical discovery, solution architecture, product decisions and then the hands-on work of shipping it. Lately that has meant AI-powered applications, retrieval-augmented generation and taking products from zero to one.",
  "I'm a product geek at heart and an advocate of Jobs to be Done theory. I want to understand the how and why behind the products people use, so that what I build solves a real problem for the people using it.",
  "Before Squiz I worked in digital product management at L'Oréal Luxe Italy, and before that as a front-end developer at Deloitte, both in Milan. Today, alongside Squiz, I'm building HobbyMate as its only founder and engineer, and HopIn, a weekly coffee club in Sydney.",
];

export const hobbymate: Role = {
  company: "HobbyMate",
  title: "Founder & Engineer",
  start: "Feb 2026",
  end: "Present",
  location: "Sydney",
  url: "https://www.heyhobbymate.com",
  summary: [
    "HobbyMate is a location-based skill-exchange platform. The idea is simple: people near you know things you want to learn, and you know things they want to learn. HobbyMate helps them find each other through shared interests and hobbies.",
    "I founded it and built it from zero to one on my own. That means owning the product vision, roadmap and go-to-market strategy as much as the solution architecture, the database design and the full-stack code, then deploying it, monitoring it in production and watching how people actually use it.",
  ],
  stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Mapbox GL", "Vercel"],
};

export const hopin: Role = {
  company: "HopIn",
  title: "Founder & Engineer",
  start: "Dec 2026",
  end: "Present",
  location: "Sydney",
  summary: [
    "HopIn is a weekly coffee club I'm building in Sydney as founder and engineer: members accept a Wednesday invitation, are seated at a table of about four, and meet at a café for thirty minutes on Saturday.",
  ],
  stack: ["Next.js", "React", "TypeScript", "PostgreSQL", "Prisma", "Playwright"],
};

export const roles: Role[] = [
  {
    company: "Squiz",
    title: "Software Engineer / Forward Deployed Engineer",
    start: "Apr 2022",
    end: "Present",
    location: "Sydney",
    url: "https://www.squiz.net",
    summary: [
      "At Squiz, I operate as a Forward Deployed Engineer (FDE), working at the intersection of software engineering, solution architecture and customer engagement. I've worked with more than thirty organisations across Australia, Europe and North America, including globally recognised institutions such as the [UK Ministry of Defence](https://www.gov.uk/government/organisations/ministry-of-defence), [Stanford University](https://www.stanford.edu/), the [Parliament of New South Wales](https://www.parliament.nsw.gov.au/) and [Gilbert + Tobin](https://www.gtlaw.com.au/).",
      "This international exposure has given me experience navigating complex technical and organisational challenges across government, higher education and enterprise environments.",
      "My work spans the entire delivery lifecycle, from technical discovery and understanding complex business problems to architecting, implementing and deploying production-ready solutions. Much of this work is within government and higher education, where accessibility, security and reliability are fundamental engineering requirements.",
      "One of my key projects at Squiz was the development and delivery of a hybrid RAG-powered conversational search product, built in React and TypeScript with multi-turn conversations, WebSocket streaming and source citations. The product has since been adopted by six other universities, driving an 18% increase in search engagement.",
      "At [Stanford University](https://www.stanford.edu/), Squiz's largest global customer, I played a key role in architecting and delivering an AI-enabled solution to modernise the university's legacy component system. The solution streamlined editorial workflows, reducing the time required to deploy new components by 25%.",
    ],
    stack: ["TypeScript", "React", "Node.js", "Python", "FastAPI", "RAG", "MCP", "WebSockets"],
  },
  {
    company: "L'Oréal",
    title: "Product Manager",
    start: "Dec 2020",
    end: "Feb 2022",
    location: "Milan",
    url: "https://www.loreal.com",
    summary: [
      "Owned digital product and technology initiatives across L'Oréal Luxe Italy's direct-to-consumer e-commerce portfolio, including [Kiehl's](https://www.kiehls.com), [Lancôme](https://www.lancome.com) and [Yves Saint Laurent](https://www.yslbeauty.com), reporting directly to the Luxe Director.",
      "Led the end-to-end development and launch of a Quick Add to Cart feature, increasing conversion rates by 5% and driving its subsequent adoption across five European markets within L'Oréal's portfolio. Oversaw digital operations for e-commerce platforms serving approximately 10 million annual visits and generating around €1 billion in annual revenue.",
    ],
  },
  {
    company: "Deloitte",
    title: "Front End Developer",
    start: "Dec 2019",
    end: "Jun 2020",
    location: "Milan",
    url: "https://www.deloitte.com",
    summary: [
      "Built front-end features for multi-brand B2C e-commerce replatforming projects for Italian fashion and luxury clients, on [Salesforce B2C Commerce Cloud](https://www.salesforce.com/commerce/).",
    ],
  },
];

export const education = {
  school: "Politecnico di Milano",
  degree: "B.Sc. Engineering of Computing Systems",
  start: "2015",
  end: "2019",
  location: "Milan",
  url: "https://www.polimi.it/en",
};

/** Grouped, not graded. Rendered as plain prose lines, not a dashboard. */
export const toolkit: { area: string; items: string }[] = [
  { area: "Languages & frameworks", items: "TypeScript, JavaScript, React, Next.js, Node.js, Python, FastAPI" },
  { area: "AI", items: "LLM integration, RAG, MCP, semantic search, embeddings" },
  { area: "Data & APIs", items: "PostgreSQL, SQL, Prisma, REST, WebSockets" },
  { area: "Delivery", items: "CI/CD, Docker, Vercel, production monitoring" },
  { area: "Ways of working", items: "Technical discovery, solution architecture, working with customers" },
];
