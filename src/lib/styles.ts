import type { DomainAccent, OpenSourceAccent, ProjectAccent } from "@/data/projects";

export interface ProjectTheme {
  cardHover: string;
  borderAccent: string;
  titleColor: string;
  bulletColor: string;
  glowGradient: string;
}

export const PROJECT_THEMES: Record<ProjectAccent, ProjectTheme> = {
  amber: {
    cardHover: "hover:border-amber-400 hover:shadow-[0_14px_35px_-4px_rgba(245,158,11,0.25)]",
    borderAccent: "border-l-amber-400",
    titleColor: "text-amber-300 group-hover:text-amber-200",
    bulletColor: "marker:text-amber-400",
    glowGradient: "from-amber-400/15 via-transparent to-transparent",
  },
  purple: {
    cardHover: "hover:border-purple-400 hover:shadow-[0_14px_35px_-4px_rgba(168,85,247,0.25)]",
    borderAccent: "border-l-purple-400",
    titleColor: "text-purple-300 group-hover:text-purple-200",
    bulletColor: "marker:text-purple-400",
    glowGradient: "from-purple-400/15 via-transparent to-transparent",
  },
  emerald: {
    cardHover: "hover:border-emerald-400 hover:shadow-lg",
    borderAccent: "border-l-emerald-400",
    titleColor: "text-emerald-300 group-hover:text-emerald-200",
    bulletColor: "marker:text-emerald-400",
    glowGradient: "from-emerald-400/15 via-transparent to-transparent",
  },
  cyan: {
    cardHover: "hover:border-cyan-400 hover:shadow-lg",
    borderAccent: "border-l-cyan-400",
    titleColor: "text-cyan-300 group-hover:text-cyan-200",
    bulletColor: "marker:text-cyan-400",
    glowGradient: "from-cyan-400/15 via-transparent to-transparent",
  },
};

export const OPEN_SOURCE_LINK_COLORS: Record<OpenSourceAccent, string> = {
  sky: "text-sky-300 group-hover:text-sky-200",
  emerald: "text-emerald-300 group-hover:text-emerald-200",
  purple: "text-purple-300 group-hover:text-purple-200",
};

export interface DomainTheme {
  border: string;
  cardHover: string;
  title: string;
  marker: string;
}

export const DOMAIN_THEMES: Record<DomainAccent, DomainTheme> = {
  amber: {
    border: "border-l-amber-400",
    cardHover: "hover:border-amber-400 hover:shadow-lg",
    title: "text-amber-300",
    marker: "marker:text-amber-400",
  },
  sky: {
    border: "border-l-sky-400",
    cardHover: "hover:border-sky-400 hover:shadow-lg",
    title: "text-sky-300",
    marker: "marker:text-sky-400",
  },
  purple: {
    border: "border-l-purple-400",
    cardHover: "hover:border-purple-400 hover:shadow-lg",
    title: "text-purple-300",
    marker: "marker:text-purple-400",
  },
  emerald: {
    border: "border-l-emerald-400",
    cardHover: "hover:border-emerald-400 hover:shadow-lg",
    title: "text-emerald-300",
    marker: "marker:text-emerald-400",
  },
};

const DEFAULT_TECH_BADGE_CLASS =
  "bg-sky-500/15 text-sky-300 border-sky-400/30 hover:border-sky-400 hover:bg-sky-500/25";

const TECH_BADGE_STYLES: Readonly<Record<string, string>> = {
  typescript:
    "bg-blue-500/15 text-blue-300 border-blue-400/30 hover:border-blue-400 hover:bg-blue-500/25",
  python:
    "bg-yellow-500/15 text-yellow-300 border-yellow-400/30 hover:border-yellow-400 hover:bg-yellow-500/25",
  fastapi:
    "bg-amber-500/15 text-amber-300 border-amber-400/30 hover:border-amber-400 hover:bg-amber-500/25",
  pydantic:
    "bg-yellow-500/15 text-yellow-300 border-yellow-400/30 hover:border-yellow-400 hover:bg-yellow-500/25",
  "applied mathematics":
    "bg-emerald-500/15 text-emerald-300 border-emerald-400/30 hover:border-emerald-400 hover:bg-emerald-500/25",
  "bytecode vm":
    "bg-amber-500/15 text-amber-300 border-amber-400/30 hover:border-amber-400 hover:bg-amber-500/25",
  "compiler isa":
    "bg-amber-500/15 text-amber-300 border-amber-400/30 hover:border-amber-400 hover:bg-amber-500/25",
  "linux posix acls":
    "bg-cyan-500/15 text-cyan-300 border-cyan-400/30 hover:border-cyan-400 hover:bg-cyan-500/25",
  vite:
    "bg-purple-500/15 text-purple-300 border-purple-400/30 hover:border-purple-400 hover:bg-purple-500/25",
  ast:
    "bg-purple-500/15 text-purple-300 border-purple-400/30 hover:border-purple-400 hover:bg-purple-500/25",
  "ast transforms":
    "bg-purple-500/15 text-purple-300 border-purple-400/30 hover:border-purple-400 hover:bg-purple-500/25",
  "jsx runtime":
    "bg-purple-500/15 text-purple-300 border-purple-400/30 hover:border-purple-400 hover:bg-purple-500/25",
  babel:
    "bg-purple-500/15 text-purple-300 border-purple-400/30 hover:border-purple-400 hover:bg-purple-500/25",
  latex:
    "bg-teal-500/15 text-teal-300 border-teal-400/30 hover:border-teal-400 hover:bg-teal-500/25",
  "node.js":
    "bg-emerald-500/15 text-emerald-300 border-emerald-400/30 hover:border-emerald-400 hover:bg-emerald-500/25",
  express:
    "bg-emerald-500/15 text-emerald-300 border-emerald-400/30 hover:border-emerald-400 hover:bg-emerald-500/25",
  supabase:
    "bg-emerald-500/15 text-emerald-300 border-emerald-400/30 hover:border-emerald-400 hover:bg-emerald-500/25",
  react:
    "bg-cyan-500/15 text-cyan-300 border-cyan-400/30 hover:border-cyan-400 hover:bg-cyan-500/25",
  mongodb:
    "bg-green-500/15 text-green-300 border-green-400/30 hover:border-green-400 hover:bg-green-500/25",
  mysql:
    "bg-green-500/15 text-green-300 border-green-400/30 hover:border-green-400 hover:bg-green-500/25",
  postgresql:
    "bg-green-500/15 text-green-300 border-green-400/30 hover:border-green-400 hover:bg-green-500/25",
  docker:
    "bg-blue-500/15 text-blue-300 border-blue-400/30 hover:border-blue-400 hover:bg-blue-500/25",
  php:
    "bg-rose-500/15 text-rose-300 border-rose-400/30 hover:border-rose-400 hover:bg-rose-500/25",
  laravel:
    "bg-rose-500/15 text-rose-300 border-rose-400/30 hover:border-rose-400 hover:bg-rose-500/25",
  "npm package":
    "bg-rose-500/15 text-rose-300 border-rose-400/30 hover:border-rose-400 hover:bg-rose-500/25",
  "tailwind css":
    "bg-sky-500/15 text-sky-300 border-sky-400/30 hover:border-sky-400 hover:bg-sky-500/25",
  "next.js":
    "bg-slate-500/15 text-slate-200 border-slate-400/30 hover:border-slate-300 hover:bg-slate-500/25",
  fastify:
    "bg-teal-500/15 text-teal-300 border-teal-400/30 hover:border-teal-400 hover:bg-teal-500/25",
  redis:
    "bg-rose-500/15 text-rose-300 border-rose-400/30 hover:border-rose-400 hover:bg-rose-500/25",
  "drizzle orm":
    "bg-lime-500/15 text-lime-300 border-lime-400/30 hover:border-lime-400 hover:bg-lime-500/25",
  websockets:
    "bg-purple-500/15 text-purple-300 border-purple-400/30 hover:border-purple-400 hover:bg-purple-500/25",
  "s3 / minio":
    "bg-amber-500/15 text-amber-300 border-amber-400/30 hover:border-amber-400 hover:bg-amber-500/25",
};

export function getTechBadgeClass(tech: string): string {
  const key = tech.trim().toLowerCase();
  if (Object.hasOwn(TECH_BADGE_STYLES, key)) {
    return TECH_BADGE_STYLES[key];
  }
  return DEFAULT_TECH_BADGE_CLASS;
}
