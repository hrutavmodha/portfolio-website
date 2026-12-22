import React from "react";
import Image from "next/image";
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
              <p className="text-base sm:text-lg text-[#7DD3FC] font-mono font-medium">
                {PERSONAL_INFO.title}
              </p>
            </div>

            <p className="text-base sm:text-lg text-[#D7E1EA] leading-relaxed">
              I am a <strong className="font-semibold text-[#F3F7FB]">Final-Year Diploma Student</strong> from{" "}
              <strong className="font-semibold text-[#F3F7FB]">India</strong> interested in compilers, web runtimes, and backend systems.
              I enjoy building software from first principles to understand how things work under the hood,
              focusing on performance, clean architecture, and reliable full-stack engineering.
            </p>
          </div>

          <div className="shrink-0 flex justify-center md:justify-end self-center w-full md:w-auto">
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
