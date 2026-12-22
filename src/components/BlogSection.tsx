import React from "react";
import Link from "next/link";
import { FiArrowRight, FiBookOpen } from "react-icons/fi";

export default function BlogSection() {
  return (
    <section id="blog" className="py-20 border-b border-[#1D2633]">
      <div className="mx-auto w-full px-8 sm:px-10 lg:px-14">
        <div data-reveal>
          <div className="group rounded-2xl border border-[#263041] border-l-4 border-l-[#7DD3FC] bg-[#141A22] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:bg-[#1A222D] hover:border-[#7DD3FC] shadow-md shadow-black/30 hover:shadow-[0_14px_35px_-4px_rgba(125,211,252,0.18)]">
            <div className="space-y-2.5 max-w-none">
              <h2 className="text-xl font-bold tracking-tight text-[#F3F7FB] font-mono flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#7DD3FC]" aria-hidden="true" />
                <span>Writing &amp; Notes</span>
              </h2>
              <p className="text-sm sm:text-base text-[#C2CEDA] leading-relaxed">
                I write down the stories, trade-offs, and technical notes behind the things I build—from
                compilers and web runtimes to backend quirks and lessons learned along the way.
              </p>
            </div>

            <Link
              href="/blog"
              className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-[#7DD3FC]/40 bg-[#7DD3FC]/10 hover:bg-[#7DD3FC]/16 text-sm font-mono font-medium text-[#BAE6FD] hover:text-[#F3F7FB] hover:border-[#7DD3FC] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_4px_14px_rgba(125,211,252,0.2)] active:scale-95"
            >
              <FiBookOpen className="h-4 w-4" aria-hidden="true" />
              <span>Read the Blog</span>
              <FiArrowRight
                className="h-4 w-4 text-[#7DD3FC] transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
