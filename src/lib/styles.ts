import type { DomainAccent, OpenSourceAccent, ProjectAccent } from "@/data/projects";

export interface ProjectTheme {
  cardHover: string;
  borderAccent: string;
  titleColor: string;
  bulletColor: string;
  glowGradient: string;
}

export const PROJECT_THEMES: Record<ProjectAccent, ProjectTheme> = {
  sky: {
    cardHover: "hover:border-[#7DD3FC] hover:shadow-[0_14px_35px_-4px_rgba(125,211,252,0.18)]",
    borderAccent: "border-l-[#7DD3FC]",
    titleColor: "text-[#BAE6FD] group-hover:text-[#E0F2FE]",
    bulletColor: "marker:text-[#7DD3FC]",
    glowGradient: "from-[#7DD3FC]/12 via-transparent to-transparent",
  },
};

export const OPEN_SOURCE_LINK_COLORS: Record<OpenSourceAccent, string> = {
  sky: "text-[#BAE6FD] group-hover:text-[#E0F2FE]",
};

export interface DomainTheme {
  border: string;
  cardHover: string;
  title: string;
  marker: string;
}

export const DOMAIN_THEMES: Record<DomainAccent, DomainTheme> = {
  sky: {
    border: "border-l-[#7DD3FC]",
    cardHover: "hover:border-[#7DD3FC] hover:shadow-lg",
    title: "text-[#BAE6FD]",
    marker: "marker:text-[#7DD3FC]",
  },
};

const LIGHT_BLUE_TECH_BADGE_CLASS =
  "bg-sky-500/10 text-[#BAE6FD] border-[#7DD3FC]/30 hover:border-[#7DD3FC]/60 hover:bg-[#7DD3FC]/16";

export function getTechBadgeClass(tech: string): string {
  void tech;
  return LIGHT_BLUE_TECH_BADGE_CLASS;
}
