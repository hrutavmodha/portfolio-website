import React from "react";
import Image from "next/image";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import GithubIcon from "@/components/icons/GithubIcon";
import { PERSONAL_INFO } from "@/data/projects";

export default function Hero() {
  return (
    <section className="py-16 sm:py-24 border-b border-[#1D2633]">
      <div className="mx-auto max-w-5xl px-6">
        <div className="flex flex-col-reverse md:flex-row md:items-center justify-between gap-8 sm:gap-12">
          <div className="max-w-2xl space-y-6">
            <div className="space-y-2">
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#F3F7FB]">
                {PERSONAL_INFO.name}
              </h1>
              <p className="text-base sm:text-lg text-[#F2C46D] font-mono font-medium">
                {PERSONAL_INFO.title}
              </p>
            </div>

            <p className="text-base sm:text-lg text-[#D7E1EA] leading-relaxed">
              I am a <strong className="font-semibold text-[#F3F7FB]">Final-Year Diploma Student</strong> from{" "}
              <strong className="font-semibold text-[#F3F7FB]">India</strong> interested in compilers, web runtimes, and backend systems.
              I enjoy building software from first principles to understand how things work under the hood,
              focusing on performance, clean architecture, and reliable full-stack engineering.
            </p>

            <p className="inline-flex items-center gap-2 text-sm font-mono text-[#9AA7B5]">
              <MapPin className="h-4 w-4 text-[#5FE3D2]" aria-hidden="true" />
              <span>India</span>
            </p>

            <div className="flex flex-wrap items-center gap-5 pt-2 text-sm">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#7DD3FC] hover:text-[#BFEFFF] font-medium transition-all duration-200 hover:-translate-y-0.5"
              >
                <GithubIcon className="h-4 w-4" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#7DD3FC]" aria-hidden="true" />
              </a>

              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="inline-flex items-center gap-1.5 text-[#5FE3D2] hover:text-[#B7FFF5] font-medium transition-all duration-200 hover:-translate-y-0.5"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{PERSONAL_INFO.email}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#3DD6C3]" aria-hidden="true" />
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
                className="w-40 h-40 sm:w-52 sm:h-52 md:w-60 md:h-60 rounded-full object-cover border-2 border-[#223042] shadow-2xl ring-4 ring-[#171717] transition-all duration-300 group-hover:border-[#F2C46D] group-hover:ring-[#F2C46D]/40 group-hover:scale-105 group-hover:shadow-[0_0_25px_rgba(242,196,109,0.28)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
