import React from "react";
import { PERSONAL_INFO } from "@/data/projects";

export default function Footer() {
  return (
    <footer className="py-12 bg-[#0f1d35] font-mono text-xs text-slate-300 border-t border-[#24426f]">
      <div className="mx-auto max-w-5xl px-6 flex flex-col sm:flex-row items-baseline justify-between gap-4">
        <div>
          <span className="text-white font-semibold">{PERSONAL_INFO.name}</span>
          <span className="mx-2 text-[#284c7e]">•</span>
          <span className="text-slate-300">{PERSONAL_INFO.title}</span>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5">
          <a href="#projects" className="text-slate-300 hover:text-amber-300 transition-colors">
            Projects
          </a>
          <a href="#open-source" className="text-slate-300 hover:text-emerald-300 transition-colors">
            Open Source
          </a>
          <a href="#focus" className="text-slate-300 hover:text-purple-300 transition-colors">
            Focus
          </a>
          <a href="#contact" className="text-slate-300 hover:text-sky-300 transition-colors">
            Contact
          </a>
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-300 hover:text-sky-300 transition-colors"
          >
            GitHub
          </a>
        </nav>
      </div>
    </footer>
  );
}
