import React from "react";
import Image from "next/image";
import { FiArrowUpRight, FiFileText } from "react-icons/fi";
import { PERSONAL_INFO } from "@/data/projects";

export default function Hero() {
  return (
    <section className="py-16 sm:py-24 border-b border-[#1D2633]">
      <div className="mx-auto w-full px-8 sm:px-10 lg:px-14">
        <div className="flex flex-col-reverse md:flex-row md:items-center justify-between gap-8 sm:gap-12">
          <div className="max-w-none space-y-6">
            <div className="space-y-2" data-reveal style={{ "--reveal-delay": "0ms" } as React.CSSProperties}>
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#F3F7FB]">
                {PERSONAL_INFO.name}
              </h1>
              <p className="text-base sm:text-lg text-[#7DD3FC] font-mono font-medium">
                {PERSONAL_INFO.title}
              </p>
            </div>

            <p className="text-base sm:text-lg text-[#D7E1EA] leading-relaxed" data-reveal style={{ "--reveal-delay": "80ms" } as React.CSSProperties}>
              I am a <strong className="font-semibold text-[#F3F7FB]">Final-Year Diploma Student</strong> from{" "}
              <strong className="font-semibold text-[#F3F7FB]">India</strong> interested in compilers, web runtimes, and backend systems.
              I enjoy building software from first principles to understand how things work under the hood,
              focusing on performance, clean architecture, and reliable full-stack engineering.
            </p>

            <p className="text-sm sm:text-base text-[#9AA7B5] leading-relaxed" data-reveal style={{ "--reveal-delay": "160ms" } as React.CSSProperties}>
              Currently wrapping up my diploma and open to software engineering internships, entry-level roles, and
              collaborations around web runtimes, developer tooling, and backend systems.
            </p>

            <div data-reveal style={{ "--reveal-delay": "240ms" } as React.CSSProperties}>
              <a
                href={PERSONAL_INFO.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#7DD3FC]/40 bg-[#7DD3FC]/10 hover:bg-[#7DD3FC]/16 text-sm font-mono font-medium text-[#BAE6FD] hover:text-[#F3F7FB] hover:border-[#7DD3FC] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_4px_14px_rgba(125,211,252,0.2)] active:scale-95"
              >
                <FiFileText className="h-4 w-4" aria-hidden="true" />
                <span>View Resume</span>
                <FiArrowUpRight className="h-3.5 w-3.5 text-[#7DD3FC]" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="shrink-0 flex justify-center md:justify-end self-center w-full md:w-auto" data-reveal style={{ "--reveal-delay": "120ms" } as React.CSSProperties}>
            <div className="relative group">
              <Image
                src={PERSONAL_INFO.avatarUrl}
                alt={PERSONAL_INFO.name}
                width={240}
                height={240}
                preload
                className="w-40 h-40 sm:w-52 sm:h-52 md:w-60 md:h-60 rounded-full object-cover border-2 border-[#223042] shadow-2xl ring-4 ring-[#1D2633] transition-all duration-300 group-hover:border-[#7DD3FC] group-hover:ring-[#7DD3FC]/40 group-hover:scale-105 group-hover:shadow-[0_0_25px_rgba(125,211,252,0.28)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
