export type ProjectAccent = "sky";
export type DomainAccent = "sky";
export type OpenSourceAccent = "sky";

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  points: string[];
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  docsUrl?: string;
  npmUrl?: string;
  logoUrl?: string;
  logoWidth?: number;
  logoHeight?: number;
  previewImageUrl?: string;
  previewImageAlt?: string;
  accent: ProjectAccent;
  featuredGlow?: boolean;
}

export interface OpenSourceItem {
  repo: string;
  name: string;
  url: string;
  role: string;
  summary: string;
  accent: OpenSourceAccent;
}

export interface TechnicalDomain {
  title: string;
  items: string[];
  accent: DomainAccent;
  icon: "cpu" | "globe" | "layout" | "server";
}

export interface NavLink {
  name: string;
  href: string;
  hoverColor: string;
  activeColor: string;
  dotColor: string;
}

export const NAV_LINKS: NavLink[] = [
  { name: "Projects", href: "/#projects", hoverColor: "hover:text-[#BAE6FD]", activeColor: "text-[#BAE6FD]", dotColor: "bg-[#7DD3FC]" },
  { name: "Open Source", href: "/#open-source", hoverColor: "hover:text-[#BAE6FD]", activeColor: "text-[#BAE6FD]", dotColor: "bg-[#7DD3FC]" },
  { name: "Focus Areas", href: "/#focus", hoverColor: "hover:text-[#BAE6FD]", activeColor: "text-[#BAE6FD]", dotColor: "bg-[#7DD3FC]" },
  { name: "Blog", href: "/blog", hoverColor: "hover:text-[#BAE6FD]", activeColor: "text-[#BAE6FD]", dotColor: "bg-[#7DD3FC]" },
  { name: "Contact", href: "/#contact", hoverColor: "hover:text-[#BAE6FD]", activeColor: "text-[#BAE6FD]", dotColor: "bg-[#7DD3FC]" },
];

export const PERSONAL_INFO = {
  name: "Hrutav Modha",
  handle: "hrutavmodha",
  avatarUrl: "/avatar-v3.jpg",
  title: "Final-Year Diploma Student",
  email: "modhahrutav@gmail.com",
  github: "https://github.com/hrutavmodha",
  linkedin: "https://www.linkedin.com/in/hrutav-modha-72b55a367",
  x: "https://x.com/hrutav53586/",
  resumeUrl: "/resume.pdf",
};

export const PROJECTS: Project[] = [
  {
    id: "driftjs",
    title: "DriftJS",
    tagline: "Experimental Web UI Framework & 256-Register Bytecode Virtual Machine",
    description:
      "An in-browser UI framework that compiles .drift components to 256-register bytecode executed by a VM instead of a Virtual DOM.",
    points: [
      "14-opcode ISA with an AOT compiler pipeline (lexer/parser/transformer/bytecode).",
      "Comment-anchored reactive regions (<!--if-->, <!--for-->) with keyed LIS reconciliation.",
      "Unified client/server VM execution with SSR hydration.",
    ],
    techStack: ["TypeScript", "Bytecode VM", "Compiler ISA", "Vite", "AST", "SSR"],
    githubUrl: "https://github.com/driftjs-org/driftjs",
    docsUrl: "https://github.com/driftjs-org/driftjs#readme",
    npmUrl: "https://www.npmjs.com/package/create-drift",
    logoUrl: "/driftjs-logo.png",
    previewImageUrl: "/preview-driftjs.svg",
    previewImageAlt: "Diagram showing DriftJS compile pipeline from .drift source to bytecode VM and DOM updates",
    accent: "sky",
    featuredGlow: true,
  },
  {
    id: "par-score-calculator",
    title: "Par Score Calculator Research",
    tagline: "Deterministic Resource-Based Cricket Par Score Model (Alternative to DLS)",
    description:
      "A deterministic alternative to DLS for rain-interrupted cricket, modeling innings capacity as a 200-point resource budget.",
    points: [
      "Cross-coupled overs/wickets forfeiture model for remaining resource utility.",
      "Dynamic stabilizer to avoid short-over distortions.",
      "Empirical weights from Cricsheet ball-by-ball data, documented in LaTeX.",
    ],
    techStack: ["Python", "Applied Mathematics", "LaTeX", "Cricsheet Data", "Algorithm Design"],
    githubUrl: "https://github.com/hrutavmodha/par-score-calculator-research",
    docsUrl: "https://github.com/hrutavmodha/par-score-calculator-research#readme",
    previewImageUrl: "/preview-par-score.svg",
    previewImageAlt: "Diagram showing Par Score Calculator deterministic 200-point resource model",
    accent: "sky",
  },
  {
    id: "ai-sandboxer",
    title: "AI Sandboxer",
    tagline: "Multi-Agent Workflow Orchestrator with Host Linux POSIX ACLs",
    description:
      "A TypeScript orchestrator for isolated multi-agent development using native Linux POSIX ACLs instead of containers.",
    points: [
      "4-agent SDLC pipeline: Planner → Developer → Tester → Reviewer.",
      "Per-stage file isolation with dedicated system users and setfacl.",
      "Clean-room boundaries: developer can't read tests; tester can't read source.",
    ],
    techStack: ["TypeScript", "Linux POSIX ACLs", "Multi-Agent Systems", "Node.js"],
    githubUrl: "https://github.com/hrutavmodha/ai-sandboxer",
    docsUrl: "https://github.com/hrutavmodha/ai-sandboxer#readme",
    previewImageUrl: "/preview-ai-sandboxer.svg",
    previewImageAlt: "Diagram showing AI Sandboxer planner, developer, tester, reviewer flow with POSIX ACL isolation boundaries",
    accent: "sky",
  },
  {
    id: "smex-store",
    title: "Smex Store",
    tagline: "Full-Stack Esports Tournament Hub, Rank Boosting & Account Marketplace",
    description:
      "A full-stack esports marketplace monorepo (Next.js 16 + Fastify v5) for tournaments, recruitment, boosting, and account trading.",
    points: [
      "Tournament brackets with live WebSocket updates and atomic roster recruitment.",
      "Marketplace with presigned S3/MinIO uploads, magic-byte validation, and MLBB boosting tools.",
      "Argon2id + dual-token JWT auth, Redis sessions/rate limiting, and admin moderation.",
    ],
    techStack: ["TypeScript", "Next.js", "Fastify", "PostgreSQL", "Redis", "Drizzle ORM", "WebSockets", "S3 / MinIO"],
    liveUrl: "https://smexofficial.in/",
    logoUrl: "/smex-store-logo.png",
    logoWidth: 84,
    logoHeight: 44,
    previewImageUrl: "/preview-smex-store.png",
    previewImageAlt: "Screenshot of Smex Store live website homepage",
    accent: "sky",
    featuredGlow: true,
  },
];

export const OPEN_SOURCE: OpenSourceItem[] = [
  {
    repo: "Ripple-TS/ripple",
    name: "Ripple TS",
    url: "https://github.com/Ripple-TS/ripple",
    role: "Contributor",
    summary:
      "Contributed streaming server-side rendering (renderToStream), DOM switch-block hydration, and language-server generic tag disambiguation.",
    accent: "sky",
  },
  {
    repo: "krausest/js-framework-benchmark",
    name: "Official JS Framework Benchmark",
    url: "https://github.com/krausest/js-framework-benchmark",
    role: "Benchmark Author",
    summary:
      "Authored and submitted the keyed benchmark implementation for DriftJS (frameworks/keyed/drift) to measure DOM reconciliation performance.",
    accent: "sky",
  },
  {
    repo: "WebEferen/ripple-router",
    name: "Ripple Router",
    url: "https://github.com/WebEferen/ripple-router",
    role: "Contributor",
    summary:
      "Helped build the documentation platform and contributed guides on typed route parameter inference.",
    accent: "sky",
  },
];

export const TECHNICAL_DOMAINS: TechnicalDomain[] = [
  {
    title: "Web Runtime Architecture",
    accent: "sky",
    icon: "globe",
    items: [
      "Keyed LIS (Longest Increasing Subsequence) DOM reconciliation",
      "Comment-anchored reactive subtrees (<!--if-->, <!--for-->)",
      "Fine-grained reactivity & explicit effect subscriptions",
      "Streaming server-side rendering & client-side hydration",
    ],
  },
  {
    title: "Compilers & Virtual Machines",
    accent: "sky",
    icon: "cpu",
    items: [
      "Register-based virtual machines & bytecode ISAs",
      "AOT compiler pipelines & constant pool generation",
      "Lexers, parsers, and AST transformation passes",
      "Bundler plugin integration (Vite, Rollup, SWC, Babel)",
      "VS Code extensions with TextMate grammars",
    ],
  },
  {
    title: "Web Development",
    accent: "sky",
    icon: "layout",
    items: [
      "Full-stack web apps with Next.js App Router, React, and TypeScript",
      "Responsive UI engineering and design systems with Tailwind CSS",
      "Client state, data fetching, and interactive frontend workflows",
      "Accessibility, semantic HTML, SEO metadata, and web security headers",
    ],
  },
  {
    title: "Backend Systems & Architecture",
    accent: "sky",
    icon: "server",
    items: [
      "RESTful API design and real-time WebSocket communication",
      "Relational data modeling, transactions, and ORMs (PostgreSQL, Drizzle)",
      "Caching, session tracking, and distributed rate limiting (Redis)",
      "Authentication & security (Argon2id, dual-token JWT, RBAC)",
      "Object storage pipelines and containerized deployments (S3/MinIO, Docker)",
    ],
  },
];
