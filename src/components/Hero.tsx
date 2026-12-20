import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import GithubIcon from "@/components/icons/GithubIcon";
import { PERSONAL_INFO } from "@/data/projects";

export default function Hero() {
  return (
    <section className="py-16 sm:py-24 border-b border-[#1f1f1f]">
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
              I am a <strong className="font-semibold text-white">Final-Year Diploma Student</strong> from{" "}
              <strong className="font-semibold text-white">India</strong> interested in compilers, web runtimes, and backend systems.
              I enjoy building software from first principles to understand how things work under the hood,
              focusing on performance, clean architecture, and reliable full-stack engineering.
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
            </div>
          </div>

          <div className="shrink-0 flex justify-center md:justify-end self-center w-full md:w-auto">
            <div className="relative group">
              <Image
                src={PERSONAL_INFO.avatarUrl}
                alt={PERSONAL_INFO.name}
                width={240}
                height={240}
                preload
                className="w-40 h-40 sm:w-52 sm:h-52 md:w-60 md:h-60 rounded-full object-cover border-2 border-[#262626] shadow-2xl ring-4 ring-[#171717] transition-all duration-300 group-hover:border-amber-400 group-hover:ring-amber-400/40 group-hover:scale-105 group-hover:shadow-[0_0_25px_rgba(245,158,11,0.35)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
