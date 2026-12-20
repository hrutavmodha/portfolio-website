import React from "react";
import { ArrowUpRight } from "lucide-react";
import { OPEN_SOURCE } from "@/data/projects";
import { OPEN_SOURCE_LINK_COLORS } from "@/lib/styles";

export default function OpenSourceSection() {
  return (
    <section id="open-source" className="py-20 border-b border-[#24426f]">
      <div className="mx-auto max-w-5xl px-6">
        <div className="space-y-2 mb-10">
          <h2 className="text-xl font-bold tracking-tight text-white font-mono flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" aria-hidden="true"></span>
            <span>Open Source Contributions</span>
          </h2>
          <p className="text-sm text-slate-300">
            Contributions to web runtimes, compiler tooling, and community benchmarks.
          </p>
        </div>

        <div className="divide-y divide-[#24426f] border-t border-b border-[#24426f]">
          {OPEN_SOURCE.map((item) => (
            <div
              key={item.repo}
              className="group py-6 px-4 -mx-4 rounded-xl space-y-2.5 transition-all duration-200 hover:bg-[#182e50] hover:border-[#284c7e] border border-transparent hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#0c192d]/50"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 font-bold ${OPEN_SOURCE_LINK_COLORS[item.accent]} transition-colors`}
                >
                  <span>{item.name}</span>
                  <span className="font-mono text-xs text-sky-300/70 font-normal">({item.repo})</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 text-sky-300" aria-hidden="true" />
                </a>

                <span className="font-mono text-xs font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 px-2.5 py-0.5 rounded transition-all duration-200 group-hover:border-emerald-400 group-hover:bg-emerald-500/25">
                  {item.role}
                </span>
              </div>

              <p className="text-sm text-slate-200 leading-relaxed">
                {item.summary}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
