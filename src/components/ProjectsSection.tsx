import React from "react";
import Image from "next/image";
import { FiArrowUpRight, FiBookOpen, FiGlobe, FiPackage } from "react-icons/fi";
import { FaGithub } from "react-icons/fa";
import { PROJECTS } from "@/data/projects";
import { PROJECT_THEMES } from "@/lib/styles";

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-20 border-b border-[#1D2633]">
      <div className="mx-auto w-full px-8 sm:px-10 lg:px-14">
        <div className="space-y-2 mb-12" data-reveal>
          <h2 className="text-xl font-bold tracking-tight text-[#F3F7FB] font-mono flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#7DD3FC]" aria-hidden="true"></span>
            <span>Top Projects</span>
          </h2>
          <p className="text-sm text-[#C2CEDA]">
            Selected engineering work across bytecode virtual machines, full-stack platforms, deterministic modeling, and systems isolation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          {PROJECTS.map((project, index) => {
            const theme = PROJECT_THEMES[project.accent];
            return (
              <div
                key={project.id}
                data-reveal
                style={{ "--reveal-delay": `${(index % 2) * 90}ms` } as React.CSSProperties}
                className="min-w-0"
              >
                <article
                  id={project.id}
                  className={`group relative flex flex-col overflow-hidden space-y-5 rounded-2xl border border-[#263041] border-l-4 ${theme.borderAccent} bg-[#141A22] p-6 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:bg-[#1A222D] shadow-md shadow-black/30 ${theme.cardHover}`}
                >
                  {project.featuredGlow && (
                    <div
                      className={`pointer-events-none absolute inset-0 bg-gradient-to-r ${theme.glowGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out`}
                    />
                  )}

                  <div className="relative z-10 flex flex-col gap-4 border-b border-[#263041] pb-5">
                    <div className="flex items-start gap-4">
                      {project.logoUrl && (
                        <Image
                          src={project.logoUrl}
                          alt={`${project.title} logo`}
                          width={project.logoWidth ?? 44}
                          height={project.logoHeight ?? 44}
                          className="h-11 w-auto max-w-[88px] rounded-lg object-contain bg-[#0F151C] p-1.5 border border-[#263041] shrink-0 mt-0.5 shadow-sm transition-transform duration-200 group-hover:scale-105"
                        />
                      )}
                      <div>
                        <h3 className={`text-xl font-bold tracking-tight transition-colors duration-200 ${theme.titleColor}`}>
                          {project.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#C2CEDA] font-mono mt-1">
                          {project.tagline}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#7DD3FC]/40 bg-[#7DD3FC]/10 hover:bg-[#7DD3FC]/16 text-[#BAE6FD] hover:text-[#F3F7FB] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7DD3FC] hover:shadow-[0_4px_12px_rgba(125,211,252,0.22)] active:scale-95 shadow-xs font-medium"
                        >
                          <FiGlobe className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Live Site</span>
                          <FiArrowUpRight className="h-3 w-3 text-[#7DD3FC]" aria-hidden="true" />
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#344253] bg-[#0F151C] hover:bg-[#1F2935] text-[#D7E1EA] hover:text-[#F3F7FB] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7DD3FC] hover:shadow-[0_4px_12px_rgba(125,211,252,0.22)] active:scale-95 shadow-xs font-medium"
                        >
                          <FaGithub className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Source</span>
                          <FiArrowUpRight className="h-3 w-3 text-[#7DD3FC]" aria-hidden="true" />
                        </a>
                      )}

                      {project.docsUrl && (
                        <a
                          href={project.docsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#344253] bg-[#0F151C] hover:bg-[#1F2935] text-[#D7E1EA] hover:text-[#F3F7FB] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7DD3FC] hover:shadow-[0_4px_12px_rgba(125,211,252,0.22)] active:scale-95 shadow-xs font-medium"
                        >
                          <FiBookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Readme</span>
                          <FiArrowUpRight className="h-3 w-3 text-[#7DD3FC]" aria-hidden="true" />
                        </a>
                      )}

                      {project.npmUrl && (
                        <a
                          href={project.npmUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#7DD3FC]/40 bg-[#7DD3FC]/10 hover:bg-[#7DD3FC]/16 text-[#BAE6FD] hover:text-[#F3F7FB] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7DD3FC] hover:shadow-[0_4px_12px_rgba(125,211,252,0.2)] active:scale-95 shadow-xs font-medium"
                        >
                          <FiPackage className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>npm</span>
                          <FiArrowUpRight className="h-3 w-3 text-[#7DD3FC]" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>

                  <p className="relative z-10 text-sm text-[#D7E1EA] leading-relaxed">
                    {project.description}
                  </p>

                  <ul className={`relative z-10 space-y-2 text-xs sm:text-sm text-[#D7E1EA] pl-4 list-disc ${theme.bulletColor}`}>
                    {project.points.map((pt) => (
                      <li key={pt} className="leading-relaxed">
                        {pt}
                      </li>
                    ))}
                  </ul>

                  {project.previewImageUrl && (
                    <div className="relative z-10 overflow-hidden rounded-xl border border-[#263041] bg-[#0B0F14]">
                      <Image
                        src={project.previewImageUrl}
                        alt={project.previewImageAlt ?? `${project.title} preview`}
                        width={1200}
                        height={630}
                        className="w-full h-auto"
                        sizes="(min-width: 768px) 480px, 100vw"
                      />
                    </div>
                  )}
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
