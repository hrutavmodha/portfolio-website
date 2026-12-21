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
    cardHover: "hover:border-[#F2C46D] hover:shadow-[0_14px_35px_-4px_rgba(242,196,109,0.18)]",
    borderAccent: "border-l-[#F2C46D]",
    titleColor: "text-[#F2C46D] group-hover:text-[#F8D996]",
    bulletColor: "marker:text-[#F2C46D]",
    glowGradient: "from-[#F2C46D]/12 via-transparent to-transparent",
  },
  purple: {
    cardHover: "hover:border-[#8AA9FF] hover:shadow-[0_14px_35px_-4px_rgba(138,169,255,0.18)]",
    borderAccent: "border-l-[#8AA9FF]",
    titleColor: "text-[#9AB5FF] group-hover:text-[#C3D4FF]",
    bulletColor: "marker:text-[#8AA9FF]",
    glowGradient: "from-[#8AA9FF]/12 via-transparent to-transparent",
  },
  emerald: {
    cardHover: "hover:border-[#3DD6C3] hover:shadow-[0_14px_35px_-4px_rgba(61,214,195,0.18)]",
    borderAccent: "border-l-[#3DD6C3]",
    titleColor: "text-[#5FE3D2] group-hover:text-[#A8F5EA]",
    bulletColor: "marker:text-[#3DD6C3]",
    glowGradient: "from-[#3DD6C3]/12 via-transparent to-transparent",
  },
  cyan: {
    cardHover: "hover:border-[#7DD3FC] hover:shadow-[0_14px_35px_-4px_rgba(125,211,252,0.16)]",
    borderAccent: "border-l-[#7DD3FC]",
    titleColor: "text-[#9EE3FF] group-hover:text-[#CDEFFF]",
    bulletColor: "marker:text-[#7DD3FC]",
    glowGradient: "from-[#7DD3FC]/12 via-transparent to-transparent",
  },
};

export const OPEN_SOURCE_LINK_COLORS: Record<OpenSourceAccent, string> = {
  sky: "text-[#7DD3FC] group-hover:text-[#CDEFFF]",
  emerald: "text-[#5FE3D2] group-hover:text-[#A8F5EA]",
  purple: "text-[#9AB5FF] group-hover:text-[#C3D4FF]",
};

export interface DomainTheme {
  border: string;
  cardHover: string;
  title: string;
  marker: string;
}

export const DOMAIN_THEMES: Record<DomainAccent, DomainTheme> = {
  amber: {
    border: "border-l-[#F2C46D]",
    cardHover: "hover:border-[#F2C46D] hover:shadow-lg",
    title: "text-[#F2C46D]",
    marker: "marker:text-[#F2C46D]",
  },
  sky: {
    border: "border-l-[#3DD6C3]",
    cardHover: "hover:border-[#3DD6C3] hover:shadow-lg",
    title: "text-[#5FE3D2]",
    marker: "marker:text-[#3DD6C3]",
  },
  purple: {
    border: "border-l-[#8AA9FF]",
    cardHover: "hover:border-[#8AA9FF] hover:shadow-lg",
    title: "text-[#9AB5FF]",
    marker: "marker:text-[#8AA9FF]",
  },
  emerald: {
    border: "border-l-[#7DD3FC]",
    cardHover: "hover:border-[#7DD3FC] hover:shadow-lg",
    title: "text-[#9EE3FF]",
    marker: "marker:text-[#7DD3FC]",
  },
};

const DEFAULT_TECH_BADGE_CLASS =
  "bg-sky-500/10 text-[#9EDAF5] border-[#3DD6C3]/25 hover:border-[#3DD6C3]/50 hover:bg-[#3DD6C3]/10";

const TECH_BADGE_STYLES: Readonly<Record<string, string>> = {
  typescript:
    "bg-[#8AA9FF]/10 text-[#B9CAFF] border-[#8AA9FF]/30 hover:border-[#8AA9FF]/60 hover:bg-[#8AA9FF]/16",
  python:
    "bg-yellow-500/10 text-[#F2D37A] border-yellow-400/25 hover:border-yellow-400/50 hover:bg-yellow-500/15",
  "applied mathematics":
    "bg-[#3DD6C3]/10 text-[#8BEBDD] border-[#3DD6C3]/30 hover:border-[#3DD6C3]/60 hover:bg-[#3DD6C3]/16",
  "bytecode vm":
    "bg-[#F2C46D]/10 text-[#F6D78B] border-[#F2C46D]/30 hover:border-[#F2C46D]/60 hover:bg-[#F2C46D]/16",
  "compiler isa":
    "bg-[#F2C46D]/10 text-[#F6D78B] border-[#F2C46D]/30 hover:border-[#F2C46D]/60 hover:bg-[#F2C46D]/16",
  "linux posix acls":
    "bg-[#7DD3FC]/10 text-[#AEE7FF] border-[#7DD3FC]/30 hover:border-[#7DD3FC]/60 hover:bg-[#7DD3FC]/16",
  vite:
    "bg-[#8AA9FF]/10 text-[#B9CAFF] border-[#8AA9FF]/30 hover:border-[#8AA9FF]/60 hover:bg-[#8AA9FF]/16",
  ast:
    "bg-[#8AA9FF]/10 text-[#B9CAFF] border-[#8AA9FF]/30 hover:border-[#8AA9FF]/60 hover:bg-[#8AA9FF]/16",
  latex:
    "bg-[#3DD6C3]/10 text-[#8BEBDD] border-[#3DD6C3]/30 hover:border-[#3DD6C3]/60 hover:bg-[#3DD6C3]/16",
  "node.js":
    "bg-emerald-500/10 text-[#8BEBDD] border-[#3DD6C3]/30 hover:border-[#3DD6C3]/60 hover:bg-[#3DD6C3]/16",
  postgresql:
    "bg-[#7DD3FC]/10 text-[#AEE7FF] border-[#7DD3FC]/30 hover:border-[#7DD3FC]/60 hover:bg-[#7DD3FC]/16",
  "next.js":
    "bg-[#9AA7B5]/10 text-[#D7E1EA] border-[#9AA7B5]/30 hover:border-[#C2CEDA]/60 hover:bg-[#9AA7B5]/16",
  fastify:
    "bg-[#3DD6C3]/10 text-[#8BEBDD] border-[#3DD6C3]/30 hover:border-[#3DD6C3]/60 hover:bg-[#3DD6C3]/16",
  redis:
    "bg-[#F2C46D]/10 text-[#F6D78B] border-[#F2C46D]/30 hover:border-[#F2C46D]/60 hover:bg-[#F2C46D]/16",
  "drizzle orm":
    "bg-[#A7D88A]/10 text-[#C7E8B0] border-[#A7D88A]/30 hover:border-[#A7D88A]/60 hover:bg-[#A7D88A]/16",
  websockets:
    "bg-[#8AA9FF]/10 text-[#B9CAFF] border-[#8AA9FF]/30 hover:border-[#8AA9FF]/60 hover:bg-[#8AA9FF]/16",
  "s3 / minio":
    "bg-[#F2C46D]/10 text-[#F6D78B] border-[#F2C46D]/30 hover:border-[#F2C46D]/60 hover:bg-[#F2C46D]/16",
};

export function getTechBadgeClass(tech: string): string {
  const key = tech.trim().toLowerCase();
  if (Object.hasOwn(TECH_BADGE_STYLES, key)) {
    return TECH_BADGE_STYLES[key];
  }
  return DEFAULT_TECH_BADGE_CLASS;
}
