import React from "react";
import { FiCpu, FiGlobe, FiLayout, FiServer } from "react-icons/fi";
import { TECHNICAL_DOMAINS } from "@/data/projects";
import { DOMAIN_THEMES } from "@/lib/styles";

const DOMAIN_ICONS = {
  cpu: FiCpu,
  globe: FiGlobe,
  layout: FiLayout,
  server: FiServer,
} as const;

export default function FocusSection() {
  return (
    <section id="focus" className="py-20 border-b border-[#1D2633]">
      <div className="mx-auto w-full px-8 sm:px-10 lg:px-14">
        <div className="space-y-2 mb-10" data-reveal>
          <h2 className="text-xl font-bold tracking-tight text-[#F3F7FB] font-mono flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#7DD3FC]" aria-hidden="true"></span>
            <span>Areas of Focus</span>
          </h2>
          <p className="text-sm text-[#C2CEDA]">
            Technical domains, systems concepts, and tooling ecosystems I work with.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          {TECHNICAL_DOMAINS.map((domain, index) => {
            const theme = DOMAIN_THEMES[domain.accent];
            return (
              <div
                key={domain.title}
                data-reveal
                style={{ "--reveal-delay": `${(index % 2) * 90}ms` } as React.CSSProperties}
                className="min-w-0"
              >
                <div
                  className={`group space-y-3 rounded-2xl border border-[#263041] bg-[#141A22] p-6 shadow-md shadow-black/30 border-l-4 ${theme.border} transition-all duration-200 ease-out hover:-translate-y-1 hover:bg-[#1A222D] ${theme.cardHover}`}
                >
                  <h3 className={`text-base font-semibold font-mono flex items-center gap-2 ${theme.title}`}>
                    {(() => {
                      const Icon = DOMAIN_ICONS[domain.icon];
                      return <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />;
                    })()}
                    <span>{domain.title}</span>
                  </h3>
                  <ul className={`space-y-1.5 text-xs sm:text-sm text-[#D7E1EA] list-disc pl-4 ${theme.marker}`}>
                    {domain.items.map((item) => (
                      <li key={item} className="leading-relaxed">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
