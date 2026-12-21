export type ProjectAccent = "amber" | "purple" | "emerald" | "cyan";
export type DomainAccent = "amber" | "sky" | "purple" | "emerald";
export type OpenSourceAccent = "sky" | "emerald" | "purple";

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
  { name: "Projects", href: "/#projects", hoverColor: "hover:text-[#5FE3D2]", activeColor: "text-[#5FE3D2]", dotColor: "bg-[#3DD6C3]" },
  { name: "Open Source", href: "/#open-source", hoverColor: "hover:text-[#5FE3D2]", activeColor: "text-[#5FE3D2]", dotColor: "bg-[#3DD6C3]" },
  { name: "Focus Areas", href: "/#focus", hoverColor: "hover:text-[#5FE3D2]", activeColor: "text-[#5FE3D2]", dotColor: "bg-[#3DD6C3]" },
  { name: "Blog", href: "/#blog", hoverColor: "hover:text-[#5FE3D2]", activeColor: "text-[#5FE3D2]", dotColor: "bg-[#3DD6C3]" },
  { name: "Contact", href: "/#contact", hoverColor: "hover:text-[#5FE3D2]", activeColor: "text-[#5FE3D2]", dotColor: "bg-[#3DD6C3]" },
];

export const PERSONAL_INFO = {
  name: "Hrutav Modha",
  handle: "hrutavmodha",
  avatarUrl: "/avatar.jpg",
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
      "A frontend UI framework powered by an in-browser register-based Bytecode Virtual Machine. Built to explore what UI rendering looks like without a Virtual DOM by compiling .drift components into bytecode instructions executed across 256 virtual registers with comment-anchored DOM updates.",
    points: [
      "256-register VM executing a custom 15-opcode bytecode ISA directly against DOM nodes.",
      "AOT compiler pipeline: Lexer → Parser → Transformer → Bytecode & Constant Pool Generator.",
      "Comment-anchored reactive regions (<!--if-->, <!--for-->) with Keyed LIS reconciliation.",
      "Unified client (DriftClientVM) and server (DriftServerVM) execution with SSR hydration.",
      "Monorepo tooling: create-drift CLI, Vite plugin, VS Code extension, ESLint, and Prettier plugins.",
    ],
    techStack: ["TypeScript", "Bytecode VM", "Compiler ISA", "Vite", "AST", "SSR"],
    githubUrl: "https://github.com/driftjs-org/driftjs",
    docsUrl: "https://github.com/driftjs-org/driftjs#readme",
    npmUrl: "https://www.npmjs.com/package/create-drift",
    logoUrl: "/driftjs-logo.png",
    accent: "amber",
    featuredGlow: true,
  },
  {
    id: "par-score-calculator",
    title: "Par Score Calculator Research",
    tagline: "Deterministic Resource-Based Cricket Par Score Model (Alternative to DLS)",
    description:
      "A mathematical paper and computational model exploring an alternative to the ICC Duckworth-Lewis-Stern method for rain-interrupted cricket. It models innings capacity as a deterministic 200-point container of potential energy, accounting for overs consumed and wickets lost through cross-coupled forfeiture.",
    points: [
      "Deterministic 200-point physical vessel model (P_total = 200) instead of statistical regression curves.",
      "Cross-coupled forfeiture: Models how overs consumed risk wickets, and wickets lost reduce the utility of remaining overs.",
      "Dynamic Stabilizer (D = ceil((200 - R_used,1) / 4)) to prevent distortions in short-over matches.",
      "Empirical weight derivation from historical international ball-by-ball data (Cricsheet).",
      "Formal academic specification paper authored and compiled in LaTeX.",
    ],
    techStack: ["Python", "Applied Mathematics", "LaTeX", "Cricsheet Data", "Algorithm Design"],
    githubUrl: "https://github.com/hrutavmodha/par-score-calculator-research",
    docsUrl: "https://github.com/hrutavmodha/par-score-calculator-research#readme",
    accent: "emerald",
  },
  {
    id: "ai-sandboxer",
    title: "AI Sandboxer",
    tagline: "Multi-Agent Workflow Orchestrator with Host Linux POSIX ACLs",
    description:
      "A TypeScript orchestrator built to experiment with isolated multi-agent software development. It enforces clean-room boundaries between planning, developing, testing, and reviewing stages by dynamically updating Linux POSIX Access Control Lists (setfacl) natively on the host OS.",
    points: [
      "4-agent SDLC workflow: Planner (tasks.json) → Developer (src/) → Tester (tests/) → Reviewer (verification).",
      "Host-level file isolation using setfacl commands under dedicated system user accounts.",
      "Clean-room separation: Developer cannot inspect tests; Tester cannot inspect implementation.",
      "Runs directly on Linux host without the overhead of container virtualization.",
    ],
    techStack: ["TypeScript", "Linux POSIX ACLs", "Multi-Agent Systems", "Node.js"],
    githubUrl: "https://github.com/hrutavmodha/ai-sandboxer",
    docsUrl: "https://github.com/hrutavmodha/ai-sandboxer#readme",
    accent: "cyan",
  },
  {
    id: "smex-store",
    title: "Smex Store",
    tagline: "Full-Stack Esports Tournament Hub, Rank Boosting & Account Marketplace",
    description:
      "A production full-stack gaming community and esports operations platform built as a TypeScript monorepo with Next.js 16 and Fastify v5. Unifies tournament brackets, squad recruitment, an MLBB rank boosting calculator, and a peer-to-peer account marketplace behind zero-trust auth and admin moderation.",
    points: [
      "Tournament engine with deterministic lifecycle states, single/double-elimination & round-robin brackets, and live WebSocket updates.",
      "Atomic squad recruitment pipeline with role hierarchy and transactional capacity checks preventing roster over-booking.",
      "Verified account marketplace using direct-to-S3/MinIO presigned uploads, binary magic-byte inspection, and dynamic deal badges.",
      "Dual-mode MLBB rank boosting calculator (Sub-Mythic fixed tiers & progressive Mythic star curves) with dispatch links.",
      "Zero-trust auth & governance: Argon2id hashing, dual-token JWT + Redis session tracking, rate limiting, and admin moderation routes.",
    ],
    techStack: ["TypeScript", "Next.js", "Fastify", "PostgreSQL", "Redis", "Drizzle ORM", "WebSockets", "S3 / MinIO"],
    liveUrl: "https://smexofficial.in/",
    logoUrl: "/smex-store-logo.png",
    logoWidth: 84,
    logoHeight: 44,
    accent: "purple",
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
    accent: "emerald",
  },
  {
    repo: "WebEferen/ripple-router",
    name: "Ripple Router",
    url: "https://github.com/WebEferen/ripple-router",
    role: "Contributor",
    summary:
      "Helped build the documentation platform and contributed guides on typed route parameter inference.",
    accent: "purple",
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
    accent: "amber",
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
    accent: "purple",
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
    accent: "emerald",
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
