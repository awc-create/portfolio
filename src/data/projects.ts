// src/data/projects.ts
// Single source of truth for the public portfolio and the public status check.
// Order here is the order shown on the site.

export type ProjectKind =
  | "Custom build" // Next.js apps built and hosted by AWC
  | "Platform" // Wix / Squarespace / WordPress / Shopify
  | "Systems" // integrations, automation, infrastructure
  | "Own product";

export type Project = {
  slug: string;
  title: string;
  client: string;
  year: string;
  kind: ProjectKind;
  /** Live URL. Omit for work with nothing public to visit. */
  url?: string;
  /** Domain to check on the public status endpoint (defaults to url host). */
  statusDomain?: string;
  /** Behind a password or passcode: shown but not linked as a normal visit. */
  private?: string;
  image?: string;
  industry: string;
  summary: string;
  /** What the client needed. */
  brief: string;
  /** What was built, in plain language. */
  built: string[];
  stack: string[];
  hosting: string;
  quote?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "prince-foods",
    title: "Prince Foods",
    client: "Prince Foods (UK)",
    year: "2025–26",
    kind: "Custom build",
    url: "https://www.prince-foods.com",
    image: "/images/websites/prince-v.webp",
    industry: "E-commerce, food",
    summary:
      "A full grocery storefront and back office for a UK & Ireland South Asian food brand, rebuilt from Wix into a custom Next.js shop.",
    brief:
      "Prince Foods had grown past what Wix could do: frozen-goods shipping rules, promotions, trade customers and a team that needed to run orders without a developer.",
    built: [
      "Storefront with Stripe checkout, shipping zones and tiered rates, gift and promo logic",
      "Admin for products, orders, returns, offers, email campaigns and daily sales stats",
      "Customer accounts, push notifications and an in-site support chat",
      "A security review and fixes before launch: data-leak, brute-force and rate-limit hardening",
    ],
    stack: ["Next.js", "Prisma", "PostgreSQL", "Stripe", "NextAuth", "Resend", "S3", "Docker"],
    hosting: "Hetzner, shared AWC pipeline",
    quote: "Adaptive Workflow Consultancy significantly boosted our visibility and traffic.",
    featured: true,
  },
  {
    slug: "canadian-dental-supplies",
    title: "Canadian Dental Supplies",
    client: "Canadian Dental Supplies Inc.",
    year: "2025–26",
    kind: "Systems",
    url: "https://canadiandentalsupplies.ca",
    image: "/images/websites/cds.webp",
    industry: "E-commerce, healthcare supply",
    summary:
      "Ongoing Shopify partner for a Canadian dental distributor: storefront work, plus the systems that tie the shop to their stock and accounts.",
    brief:
      "Thousands of SKUs, a warehouse that runs on QuickBooks Desktop and a team keeping product data in spreadsheets. Every order meant retyping.",
    built: [
      "A service that posts every paid Shopify order into QuickBooks Desktop as a sales order, matched by SKU and barcode",
      "Two-way Google Sheets and Shopify product sync with nightly automation",
      "Storefront landing and search experience, Shopify Tax migration and EU compliance changes",
      "Zoho inventory workflow, Google Ads promo builds and handover guides for the team",
    ],
    stack: ["Shopify", "Node.js", "QuickBooks Web Connector", "Apps Script", "SQLite", "Docker"],
    hosting: "Shopify + sync service on Hetzner",
    featured: true,
  },
  {
    slug: "essentia",
    title: "Essentia",
    client: "Essentia Agency",
    year: "2025–26",
    kind: "Custom build",
    url: "https://essentiaagency.co.uk",
    image: "/images/websites/essentia.webp",
    industry: "Music, hospitality",
    summary:
      "Brand and booking site for a Birmingham collective of DJs and live musicians who play restaurants, bars and brand events.",
    brief:
      "The collective (formerly Nocturna) needed to look as premium as the venues they play, and to edit every section themselves.",
    built: [
      "Dark, atmosphere-first site with an enquiry flow for venues and a join flow for artists",
      "Admin where every page section, client logo and image is editable",
      "Email notifications and media uploads",
    ],
    stack: ["Next.js", "Prisma", "PostgreSQL", "NextAuth", "Resend", "UploadThing"],
    hosting: "Hetzner, shared AWC pipeline",
    featured: true,
  },
  {
    slug: "travel-with-shego",
    title: "Travel With SHEGO",
    client: "Baraawe Hope Center",
    year: "2025",
    kind: "Custom build",
    url: "https://travelwithshego.com",
    image: "/images/websites/shegotravels.webp",
    industry: "Charity",
    summary:
      "Fundraising site for a school and orphans' home in Baraawe, Somalia, with Stripe donations and a charity auction.",
    brief:
      "A founder telling the story through travel, who needed donations to be simple and trustworthy for supporters abroad.",
    built: [
      "Stripe donations with set amounts tied to what each gift pays for",
      "Online charity auction with bidding",
      "Admin for stories, gallery, testimonials and appeals",
    ],
    stack: ["Next.js", "Prisma", "PostgreSQL", "Stripe", "Resend", "Framer Motion"],
    hosting: "Hetzner, shared AWC pipeline",
  },
  {
    slug: "regio-foods",
    title: "Regio Foods",
    client: "Regio Foods Pvt. Ltd.",
    year: "2025",
    kind: "Custom build",
    url: "https://regiofoods.in",
    image: "/images/websites/regio.webp",
    industry: "Food manufacturing",
    summary:
      "B2B site for a Kerala food manufacturer selling to export buyers: products, factory, certifications and quote requests.",
    brief:
      "Export buyers judge a factory before they ever visit. The site had to show scale, quality systems and the cold chain.",
    built: [
      "Product catalogue with categories and variants",
      "Quote, sample and factory-visit enquiries routed to the team",
      "Admin for content blocks, media and products",
    ],
    stack: ["Next.js", "Prisma", "PostgreSQL", "NextAuth", "S3"],
    hosting: "Hetzner, shared AWC pipeline",
  },
  {
    slug: "dr-code-ezenna",
    title: "Dr Code Ezenna",
    client: "Dr Odera Ezenna",
    year: "2025–26",
    kind: "Custom build",
    url: "https://drcodezenna.com",
    image: "/images/websites/drcode.webp",
    industry: "Academia, writing",
    summary:
      "Portfolio and blog for a PhD lecturer and writer, built for long-form posts, teaching material and an upcoming book.",
    brief:
      "A writer's site that reads like print, and that she can publish to without help.",
    built: [
      "Editorial layout drawn from her background in reporting",
      "Blog and teaching posts with an admin editor and newsletter subscribers",
      "Transactional and newsletter email",
    ],
    stack: ["Next.js", "Prisma", "PostgreSQL", "NextAuth", "Resend", "UploadThing"],
    hosting: "Hetzner, shared AWC pipeline",
  },
  {
    slug: "mada-fm",
    title: "MADA FM",
    client: "MADA FM Ltd",
    year: "2025",
    kind: "Custom build",
    url: "https://madafmltd.co.uk",
    image: "/images/websites/madafmltd.webp",
    industry: "Building services",
    summary:
      "Site for a 24/7 London electrical and F-Gas air conditioning contractor, set up so callers reach them fast.",
    brief:
      "Emergency callouts come from phones. The phone number and services had to be one tap away on every page.",
    built: ["Fast static-first pages for each service", "Contact and callout forms", "Local SEO groundwork for London"],
    stack: ["Next.js", "Framer Motion", "Jest"],
    hosting: "Hetzner, shared AWC pipeline",
  },
  {
    slug: "everything-visual",
    title: "Everything Visual",
    client: "Everything Visual",
    year: "2026",
    kind: "Custom build",
    url: "https://everything-visual.co.uk",
    private: "In private preview",
    industry: "Creative studio",
    summary:
      "Site and admin for a visual creative studio, currently in a password-protected private preview before launch.",
    brief: "A studio site the owner can fill with work and enquiries as it grows.",
    built: [
      "Enquiry handling and policy pages managed from an admin",
      "Media library on S3-compatible storage",
      "Private-preview gate while content is finished",
    ],
    stack: ["Next.js 16", "Prisma", "PostgreSQL", "NextAuth", "Resend"],
    hosting: "Hetzner, shared AWC pipeline",
  },
  {
    slug: "jacob-angelie",
    title: "Jacob & Angelie",
    client: "Private client",
    year: "2026",
    kind: "Custom build",
    url: "https://jacobandangelieincebu.com",
    private: "Guests only",
    industry: "Wedding",
    summary:
      "A passcode-protected wedding site for a celebration in Cebu City: schedule, entourage, travel and a guest photo upload.",
    brief:
      "Guests flying in from several countries needed one place for everything, kept away from the public.",
    built: [
      "Shared-passcode gate on every page",
      "Itinerary, entourage, travel and FAQ pages from one content file",
      "Guest photo and video uploads to object storage",
    ],
    stack: ["Next.js", "Tailwind", "Hetzner Object Storage"],
    hosting: "Hetzner, shared AWC pipeline",
  },
  {
    slug: "karlus-g-tailor",
    title: "Karlus G. Tailor",
    client: "Karlus G. Tailor",
    year: "2026",
    kind: "Platform",
    url: "https://karlusg-tailor.co.uk",
    image: "/images/websites/karlus-g.webp",
    industry: "Bespoke tailoring",
    summary:
      "Care and maintenance for a Jewellery Quarter bespoke tailor's WordPress site: security, payments and regular fixes.",
    brief: "A long-running WordPress site under bot attack, with a client who wanted to take payments online.",
    built: [
      "Cloudflare Turnstile bot protection on forms",
      "Stripe payments through the owner's own account",
      "Regular updates, page fixes and visitor analytics",
    ],
    stack: ["WordPress", "Cloudflare", "Stripe"],
    hosting: "IONOS (client hosting)",
  },
  {
    slug: "the-dream-teacher",
    title: "The Dream Teacher",
    client: "The Dream Teacher",
    year: "2024",
    kind: "Platform",
    url: "https://www.thedreamteacher.co.uk",
    image: "/images/the-dream-teacher-site.png",
    industry: "Health, coaching",
    summary: "A calm, trust-led site for a UK sleep consultant that explains services clearly and drives enquiries.",
    brief: "A site the consultant could manage herself, that felt as calm as her service.",
    built: ["Squarespace build and design", "Service pages and enquiry flow", "Handover so she edits it herself"],
    stack: ["Squarespace"],
    hosting: "Squarespace",
    quote: "Attention to detail and design transformed my website.",
  },
  {
    slug: "awc-platform",
    title: "AWC delivery platform",
    client: "Adaptive Workflow Consultancy",
    year: "2025–26",
    kind: "Systems",
    url: "https://adaptiveworks.net",
    industry: "Infrastructure",
    summary:
      "The hosting platform every custom site above runs on: one push to deploy, automatic TLS, health checks and a private ops dashboard.",
    brief:
      "Running a dozen client apps by hand doesn't scale. Each site needed the same safe path from git push to production.",
    built: [
      "A shared GitHub Actions receiver: each repo dispatches a deploy, the pipeline builds a Docker image, pushes to GHCR and rolls it out over SSH",
      "Traefik routing and Let's Encrypt certificates by container label",
      "Terraform for the Hetzner host, a shared Postgres setup and per-site environments",
      "This site's admin: uptime, containers, security and database views",
    ],
    stack: ["GitHub Actions", "Docker", "Traefik", "Terraform", "Hetzner", "PostgreSQL", "Next.js"],
    hosting: "Hetzner",
  },
  {
    slug: "dischargeai",
    title: "DischargeAI",
    client: "Own product",
    year: "2026",
    kind: "Own product",
    industry: "Health tech",
    summary:
      "A self-hosted discharge letter generator for NHS teams, where patient data never leaves the hospital network. In development.",
    brief:
      "Discharge letters eat clinician time, and cloud AI tools aren't an option for patient data.",
    built: [
      "Local language model served by Ollama, behind a FastAPI backend",
      "Next.js interface with a clinician review step before anything is issued",
      "Designed around NHS data protection from the start",
    ],
    stack: ["Next.js", "FastAPI", "Ollama", "SQLite", "Docker"],
    hosting: "On-premise",
  },
];

export const kinds: ProjectKind[] = ["Custom build", "Platform", "Systems", "Own product"];

export function statusDomainOf(p: Project): string | null {
  if (p.statusDomain) return p.statusDomain;
  if (!p.url) return null;
  try {
    return new URL(p.url).host;
  } catch {
    return null;
  }
}
