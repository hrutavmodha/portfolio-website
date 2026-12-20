import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import GithubIcon from "@/components/icons/GithubIcon";
import { PROJECTS } from "@/data/projects";
import { PROJECT_THEMES, getTechBadgeClass } from "@/lib/styles";

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-20 border-b border-[#24426f]">
      <div className="mx-auto max-w-5xl px-6">
        <div className="space-y-2 mb-12">
          <h2 className="text-xl font-bold tracking-tight text-white font-mono flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" aria-hidden="true"></span>
            <span>Top Projects</span>
          </h2>
          <p className="text-sm text-slate-300">
            Selected engineering work across bytecode virtual machines, full-stack platforms, deterministic modeling, and systems isolation.
          </p>
        </div>

        <div className="space-y-10">
          {PROJECTS.map((project) => {
            const theme = PROJECT_THEMES[project.accent];
            return (
              <article
                key={project.id}
                id={project.id}
                className={`group relative overflow-hidden space-y-6 rounded-2xl border border-[#284c7e] border-l-4 ${theme.borderAccent} bg-[#182e50] p-6 sm:p-8 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:bg-[#1f3b66] shadow-md shadow-[#0c192d]/50 ${theme.cardHover}`}
              >
                {project.featuredGlow && (
                  <div
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-r ${theme.glowGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out`}
                  />
                )}

                <div className="relative z-10 flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 border-b border-[#284c7e] pb-5">
                  <div className="flex items-start gap-4">
                    {project.logoUrl && (
                      <Image
                        src={project.logoUrl}
                        alt={`${project.title} logo`}
                        width={project.logoWidth ?? 44}
                        height={project.logoHeight ?? 44}
                        className="h-11 w-auto max-w-[88px] rounded-lg object-contain bg-[#12233f] p-1.5 border border-[#284c7e] shrink-0 mt-0.5 shadow-sm transition-transform duration-200 group-hover:scale-105"
                      />
                    )}
                    <div>
                      <h3 className={`text-xl font-bold tracking-tight transition-colors duration-200 ${theme.titleColor}`}>
                        {project.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-300 font-mono mt-1">
                        {project.tagline}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-2 sm:pt-0 shrink-0 text-xs font-mono">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-emerald-500/40 bg-emerald-950/40 hover:bg-emerald-900/50 text-emerald-300 hover:text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400 hover:shadow-[0_4px_12px_rgba(16,185,129,0.25)] active:scale-95 shadow-xs font-medium"
                      >
                        <span>Live Site</span>
                        <ArrowUpRight className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                      </a>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#2d5288] bg-[#12233f] hover:bg-[#203f6d] text-slate-200 hover:text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400 hover:shadow-[0_4px_12px_rgba(56,189,248,0.25)] active:scale-95 shadow-xs font-medium"
                      >
                        <GithubIcon className="h-3.5 w-3.5" />
                        <span>Source</span>
                        <ArrowUpRight className="h-3 w-3 text-sky-400" aria-hidden="true" />
                      </a>
                    )}

                    {project.docsUrl && (
                      <a
                        href={project.docsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#2d5288] bg-[#12233f] hover:bg-[#203f6d] text-slate-200 hover:text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400 hover:shadow-[0_4px_12px_rgba(56,189,248,0.25)] active:scale-95 shadow-xs font-medium"
                      >
                        <span>Readme</span>
                        <ArrowUpRight className="h-3 w-3 text-sky-400" aria-hidden="true" />
                      </a>
                    )}

                    {project.npmUrl && (
                      <a
                        href={project.npmUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-rose-500/40 bg-rose-950/40 hover:bg-rose-900/50 text-rose-300 hover:text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-rose-400 hover:shadow-[0_4px_12px_rgba(244,63,94,0.25)] active:scale-95 shadow-xs font-medium"
                      >
                        <span>npm</span>
                        <ArrowUpRight className="h-3 w-3 text-rose-400" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>

                <p className="relative z-10 text-sm sm:text-base text-slate-200 leading-relaxed">
                  {project.description}
                </p>

                <ul className={`relative z-10 space-y-2 text-xs sm:text-sm text-slate-200 pl-4 list-disc ${theme.bulletColor}`}>
                  {project.points.map((pt) => (
                    <li key={pt} className="leading-relaxed">
                      {pt}
                    </li>
                  ))}
                </ul>

                <div className="relative z-10 flex flex-wrap gap-2 pt-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-medium border transition-all duration-200 hover:scale-105 cursor-default ${getTechBadgeClass(tech)}`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
