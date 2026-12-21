import React from "react";
import { ArrowUpRight, GitPullRequestArrow } from "lucide-react";
import { OPEN_SOURCE } from "@/data/projects";
import { OPEN_SOURCE_LINK_COLORS } from "@/lib/styles";

export default function OpenSourceSection() {
  return (
    <section id="open-source" className="py-20 border-b border-[#1D2633]">
      <div className="mx-auto max-w-5xl px-6">
        <div className="space-y-2 mb-10">
          <h2 className="text-xl font-bold tracking-tight text-[#F3F7FB] font-mono flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#3DD6C3]" aria-hidden="true"></span>
            <span>Open Source Contributions</span>
          </h2>
          <p className="text-sm text-[#C2CEDA]">
            Contributions to web runtimes, compiler tooling, and community benchmarks.
          </p>
        </div>

        <div className="divide-y divide-[#1D2633] border-t border-b border-[#1D2633]">
          {OPEN_SOURCE.map((item) => (
            <div
              key={item.repo}
              className="group py-6 px-4 -mx-4 rounded-xl space-y-2.5 transition-all duration-200 hover:bg-[#141A22] hover:border-[#263041] border border-transparent hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/30"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 font-bold ${OPEN_SOURCE_LINK_COLORS[item.accent]} transition-colors`}
                >
                  <span>{item.name}</span>
                  <span className="font-mono text-xs text-[#7DD3FC]/70 font-normal">({item.repo})</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 text-[#7DD3FC]" aria-hidden="true" />
                </a>

                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold bg-[#3DD6C3]/12 text-[#5FE3D2] border border-[#3DD6C3]/30 px-2.5 py-0.5 rounded transition-all duration-200 group-hover:border-[#3DD6C3] group-hover:bg-[#3DD6C3]/20">
                  <GitPullRequestArrow className="h-3 w-3" aria-hidden="true" />
                  <span>{item.role}</span>
                </span>
              </div>

              <p className="text-sm text-[#D7E1EA] leading-relaxed">
                {item.summary}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
