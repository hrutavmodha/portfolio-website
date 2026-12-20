import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import GithubIcon from "@/components/icons/GithubIcon";
import { PERSONAL_INFO } from "@/data/projects";

export default function Hero() {
  return (
    <section className="py-16 sm:py-24 border-b border-[#24426f]">
      <div className="mx-auto max-w-5xl px-6">
        <div className="flex flex-col-reverse md:flex-row md:items-center justify-between gap-8 sm:gap-12">
          <div className="max-w-2xl space-y-6">
            <div className="space-y-2">
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
                {PERSONAL_INFO.name}
              </h1>
              <p className="text-base sm:text-lg text-amber-300 font-mono font-medium">
                {PERSONAL_INFO.title}
              </p>
            </div>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
              I am a software developer interested in compilers, web runtimes, and systems programming.
              I like building projects from first principles to understand how things work under the hood—such as{" "}
              <a
                href="#driftjs"
                className="text-amber-300 hover:text-amber-200 underline underline-offset-4 decoration-amber-400/60 hover:decoration-amber-200 font-medium transition-colors"
              >
                DriftJS
              </a>{" "}
              (an experimental bytecode-driven UI framework),{" "}
              <a
                href="#smex-store"
                className="text-purple-300 hover:text-purple-200 underline underline-offset-4 decoration-purple-400/60 hover:decoration-purple-200 font-medium transition-colors"
              >
                Smex Store
              </a>{" "}
              (a full-stack esports &amp; marketplace platform), and researching a deterministic resource model for{" "}
              <a
                href="#par-score-calculator"
                className="text-emerald-300 hover:text-emerald-200 underline underline-offset-4 decoration-emerald-400/60 hover:decoration-emerald-200 font-medium transition-colors"
              >
                cricket par scores
              </a>
              .
            </p>

            <div className="flex flex-wrap items-center gap-5 pt-2 text-sm">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sky-300 hover:text-sky-200 font-medium transition-all duration-200 hover:-translate-y-0.5"
              >
                <GithubIcon className="h-4 w-4" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
              </a>

              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="inline-flex items-center gap-1.5 text-emerald-300 hover:text-emerald-200 font-medium transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>{PERSONAL_INFO.email}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              </a>

              <span className="text-[#284c7e]" aria-hidden="true">•</span>
              <span className="text-rose-300 font-mono text-xs">India (IST)</span>
            </div>
          </div>

          <div className="shrink-0 flex justify-center md:justify-end self-center w-full md:w-auto">
            <div className="relative group">
              <Image
                src={PERSONAL_INFO.avatarUrl}
                alt={PERSONAL_INFO.name}
                width={144}
                height={144}
                preload
                className="w-28 h-28 sm:w-36 sm:h-36 rounded-full object-cover border-2 border-[#284c7e] shadow-2xl ring-4 ring-[#1a3258] transition-all duration-300 group-hover:border-amber-400 group-hover:ring-amber-400/40 group-hover:scale-105 group-hover:shadow-[0_0_25px_rgba(245,158,11,0.35)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
