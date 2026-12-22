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
  { name: "Blog", href: "/#blog", hoverColor: "hover:text-[#BAE6FD]", activeColor: "text-[#BAE6FD]", dotColor: "bg-[#7DD3FC]" },
  { name: "Contact", href: "/#contact", hoverColor: "hover:text-[#BAE6FD]", activeColor: "text-[#BAE6FD]", dotColor: "bg-[#7DD3FC]" },
];

export const PERSONAL_INFO = {
  name: "Hrutav Modha",
  handle: "hrutavmodha",
  avatarUrl: "/avatar-v3.jpg",
  title: "Final-Year Diploma Student",
  email: "modhahrutav@gmail.com",
  github: "https://github.com/hrutavmodha",
};

export const PROJECTS: Project[] = [
  {
    id: "driftjs",
    title: "DriftJS",
    tagline: "Experimental Web UI Framework & 256-Register Bytecode Virtual Machine",
    description:
      "An in-browser frontend UI framework powered by a 256-register bytecode VM instead of a Virtual DOM, compiling .drift components directly into DOM-updating instructions.",
    points: [
      "Custom 14-opcode bytecode ISA with an AOT compiler pipeline (Lexer → Parser → Transformer → Bytecode).",
      "Comment-anchored reactive regions (<!--if-->, <!--for-->) with Keyed LIS reconciliation.",
      "Unified DriftClientVM / DriftServerVM execution with SSR hydration and monorepo tooling.",
    ],
    techStack: ["TypeScript", "Bytecode VM", "Compiler ISA", "Vite", "AST", "SSR"],
    githubUrl: "https://github.com/driftjs-org/driftjs",
    docsUrl: "https://github.com/driftjs-org/driftjs#readme",
    npmUrl: "https://www.npmjs.com/package/create-drift",
    logoUrl: "/driftjs-logo.png",
    accent: "sky",
    featuredGlow: true,
  },
  {
    id: "par-score-calculator",
    title: "Par Score Calculator Research",
    tagline: "Deterministic Resource-Based Cricket Par Score Model (Alternative to DLS)",
    description:
      "An alternative to ICC's Duckworth-Lewis-Stern method for rain-interrupted cricket, modeling innings capacity as a deterministic 200-point energy container.",
    points: [
      "Cross-coupled forfeiture modeling how overs consumed and wickets lost affect remaining utility.",
      "Dynamic stabilizer (D = ceil((200 - R_used,1) / 4)) to prevent short-over distortions.",
      "Empirical weights derived from Cricsheet ball-by-ball data, documented in a LaTeX paper.",
    ],
    techStack: ["Python", "Applied Mathematics", "LaTeX", "Cricsheet Data", "Algorithm Design"],
    githubUrl: "https://github.com/hrutavmodha/par-score-calculator-research",
    docsUrl: "https://github.com/hrutavmodha/par-score-calculator-research#readme",
    accent: "sky",
  },
  {
    id: "ai-sandboxer",
    title: "AI Sandboxer",
    tagline: "Multi-Agent Workflow Orchestrator with Host Linux POSIX ACLs",
    description:
      "A TypeScript orchestrator for isolated multi-agent development using native Linux POSIX ACLs (setfacl) instead of containers.",
    points: [
      "4-agent SDLC pipeline: Planner → Developer → Tester → Reviewer.",
      "Per-stage host file isolation under dedicated system users via setfacl.",
      "Clean-room boundaries: Developer cannot read tests; Tester cannot read source.",
    ],
    techStack: ["TypeScript", "Linux POSIX ACLs", "Multi-Agent Systems", "Node.js"],
    githubUrl: "https://github.com/hrutavmodha/ai-sandboxer",
    docsUrl: "https://github.com/hrutavmodha/ai-sandboxer#readme",
    accent: "sky",
  },
  {
    id: "smex-store",
    title: "Smex Store",
    tagline: "Full-Stack Esports Tournament Hub, Rank Boosting & Account Marketplace",
    description:
      "A full-stack esports and gaming marketplace monorepo built with Next.js 16 and Fastify v5, covering tournaments, squad recruitment, boosting, and account trading.",
    points: [
      "Tournament brackets (single/double elimination, round-robin) with live WebSocket updates and atomic roster recruitment.",
      "Account marketplace with presigned S3/MinIO uploads, magic-byte validation, and an MLBB boosting calculator.",
      "Argon2id auth, dual-token JWT with Redis sessions, rate limiting, and admin moderation.",
    ],
    techStack: ["TypeScript", "Next.js", "Fastify", "PostgreSQL", "Redis", "Drizzle ORM", "WebSockets", "S3 / MinIO"],
    liveUrl: "https://smexofficial.in/",
    logoUrl: "/smex-store-logo.png",
    logoWidth: 84,
    logoHeight: 44,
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
