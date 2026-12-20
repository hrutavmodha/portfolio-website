import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import GithubIcon from "@/components/icons/GithubIcon";
import MobileNav from "@/components/MobileNav";
import DesktopNav from "@/components/DesktopNav";
import { NAV_LINKS, PERSONAL_INFO } from "@/data/projects";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#2a2a2a] bg-[#111111]">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 h-16">
        <Link
          href="/"
          className="font-mono text-sm font-bold tracking-tight text-white hover:text-sky-300 transition-colors"
        >
          {PERSONAL_INFO.name}
        </Link>

        <DesktopNav links={NAV_LINKS} />

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-slate-300 hover:text-white transition-all duration-200 hover:scale-110"
          >
            <GithubIcon className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-amber-300 hover:text-amber-200 border border-amber-400/50 bg-amber-400/10 hover:bg-amber-400/20 hover:border-amber-300 rounded-md px-3 py-1.5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(245,158,11,0.25)] active:scale-95"
          >
            <span>Email</span>
            <ArrowUpRight className="h-3 w-3 text-amber-400" aria-hidden="true" />
          </a>
        </div>

        <MobileNav
          links={NAV_LINKS}
          githubUrl={PERSONAL_INFO.github}
          email={PERSONAL_INFO.email}
        />
      </div>
    </header>
  );
}
