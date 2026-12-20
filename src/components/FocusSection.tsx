import React from "react";
import { TECHNICAL_DOMAINS } from "@/data/projects";
import { DOMAIN_THEMES } from "@/lib/styles";

export default function FocusSection() {
  return (
    <section id="focus" className="py-20 border-b border-[#24426f]">
      <div className="mx-auto max-w-5xl px-6">
        <div className="space-y-2 mb-10">
          <h2 className="text-xl font-bold tracking-tight text-white font-mono flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-purple-400" aria-hidden="true"></span>
            <span>Areas of Focus</span>
          </h2>
          <p className="text-sm text-slate-300">
            Technical domains, systems concepts, and tooling ecosystems I work with.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TECHNICAL_DOMAINS.map((domain) => {
            const theme = DOMAIN_THEMES[domain.accent];
            return (
              <div
                key={domain.title}
                className={`group space-y-3 rounded-2xl border border-[#284c7e] bg-[#182e50] p-6 shadow-md shadow-[#0c192d]/50 border-l-4 ${theme.border} transition-all duration-200 ease-out hover:-translate-y-1 hover:bg-[#1f3b66] ${theme.cardHover}`}
              >
                <h3 className={`text-base font-semibold font-mono ${theme.title}`}>
                  {domain.title}
                </h3>
                <ul className={`space-y-1.5 text-xs sm:text-sm text-slate-200 list-disc pl-4 ${theme.marker}`}>
                  {domain.items.map((item) => (
                    <li key={item} className="leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
