import type { ShapeName } from "@/components/site/shapes";

// The words on the page, in one place.

export const PERSON = {
  name: "Francesco Saponaro",
  role: "Full-stack developer",
  city: "Paris",
  email: "francescosaponaro5@gmail.com",
  github: "https://github.com/francesco-saponaro",
  githubLabel: "github.com/francesco-saponaro",
  linkedin: "https://www.linkedin.com/in/francesco-saponaro87",
  linkedinLabel: "linkedin.com/in/francesco-saponaro87",
} as const;

export const HERO = {
  kicker: "Full-stack developer · Paris",
  lines: ["Francesco Saponaro.", "TypeScript, end to end."],
  lead: "Five years building web and mobile products in TypeScript, from the data model to the last screen: React and Next.js in front, Node.js and PostgreSQL behind, Expo for mobile. Now also building security tools.",
} as const;

export const MANIFESTO =
  "I'm often the only developer on a product, so I own all of it: the schema, the API, the screens, the release. About a dozen shipped so far. Next: software that keeps people and their data safe.";

export interface Job {
  shape: ShapeName;
  time: string;
  org: string;
  role: string;
  text: string;
  points?: string[];
}

export const WORK: Job[] = [
  {
    shape: "gear",
    time: "2024 – now",
    org: "Zumbat Hub",
    role: "Full-stack and app developer",
    text: "The developer the company comes to for web platforms, mobile apps, back ends and integrations, for clients in e-commerce, food, utilities and internal tools. I decide the structure, data model and deployment of each product, aiming to keep the changes we expect cheap to make, and I work with clients on scope.",
    points: [
      "Built the core frontend of a large e-commerce platform in Next.js and TypeScript.",
      "Specified and built a demand and inventory planning SaaS for a direct-sales company: weekly planning grids, its own commercial calendar, warehouse and pallet rules. MongoDB because customer files arrive in many layouts, with the business rules in tested code.",
      "Building forecasting and warehouse dashboards for a second client, with automatic stock balancing between warehouses.",
      "Built a WhatsApp booking assistant for barbers on the Claude API. Every booking is validated in code before it's saved, so the bot can't create a wrong one, and a benchmark suite and a daily automatic training run catch regressions before release.",
      "Rebuilt the company's flagship mobile app from Flutter to Expo and shipped it on the App Store, Google Play and Huawei AppGallery.",
      "Set up CI so lint, types and tests run on every pull request, and fixed slow pages and queries by measuring first, then fixing the cause.",
    ],
  },
  {
    shape: "house",
    time: "2022 – 2024",
    org: "Houseplus Innovation",
    role: "Full-stack developer",
    text: "Built and maintained the web apps of a proptech company that uses machine learning for property valuations and market forecasts: React and TypeScript front ends and Node.js services, from feature to production.",
  },
];

export type Tone = "mint" | "tangerine" | "sky" | "butter" | "lilac";
export const TONES: Tone[] = ["mint", "tangerine", "sky", "butter", "lilac"];

export const HOW: Array<{ tone: Tone; title: string; text: string }> = [
  { tone: "mint", title: "Think it through first", text: "I work out the data model and the architecture before I write code. It is what keeps a product solid when the pace picks up." },
  { tone: "tangerine", title: "Plain, tested code", text: "Tests first, strict TypeScript, every input checked at the edge, and every change through CI and a pull request. Code a colleague can pick up on day one." },
  { tone: "sky", title: "Coding agents, with judgment", text: "I use coding agents every day. I write the spec, give them the context, review every diff and own what ships." },
];

export const FACTS: Array<{ label: string; text: string }> = [
  { label: "Languages", text: "English, advanced (C1). Italian, native. Portuguese, conversational. French, learning." },
  { label: "Where", text: "Paris. In the office, hybrid or remote." },
  { label: "Citizenship", text: "Italian and British: free to work in the EU and the UK." },
];
