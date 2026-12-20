import React from "react";
import { ArrowUp } from "lucide-react";
import { PERSONAL_INFO } from "@/data/projects";

export default function Footer() {
  return (
    <footer className="py-6 bg-[#111111] font-mono text-xs text-slate-400 border-t border-[#2a2a2a]">
      <div className="mx-auto max-w-5xl px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-slate-200">
          © {new Date().getFullYear()} {PERSONAL_INFO.name}
        </p>

        <a
          href="#"
          className="inline-flex items-center gap-1.5 text-slate-300 hover:text-amber-300 transition-colors"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
