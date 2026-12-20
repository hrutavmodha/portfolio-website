import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function BlogSection() {
  return (
    <section className="py-20 border-b border-[#1f1f1f]">
      <div className="mx-auto max-w-5xl px-6">
        <div className="group rounded-2xl border border-[#2e2e2e] border-l-4 border-l-rose-400 bg-[#121212] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:bg-[#1c1c1c] hover:border-rose-400 shadow-md shadow-black/50 hover:shadow-[0_14px_35px_-4px_rgba(244,63,94,0.2)]">
          <div className="space-y-2.5 max-w-xl">
            <h2 className="text-xl font-bold tracking-tight text-white font-mono flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400" aria-hidden="true" />
              <span>Writing &amp; Notes</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              I write down the stories, trade-offs, and technical notes behind the things I build—from
              compilers and web runtimes to backend quirks and lessons learned along the way.
            </p>
          </div>

          <Link
            href="/blog"
            className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-rose-500/40 bg-rose-950/40 hover:bg-rose-900/50 text-sm font-mono font-medium text-rose-300 hover:text-white hover:border-rose-400 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_4px_14px_rgba(244,63,94,0.25)] active:scale-95"
          >
            <span>Read the Blog</span>
            <ArrowRight
              className="h-4 w-4 text-rose-400 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
