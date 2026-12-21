import React from "react";
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import GithubIcon from "@/components/icons/GithubIcon";
import MobileNav from "@/components/MobileNav";
import DesktopNav from "@/components/DesktopNav";
import { NAV_LINKS, PERSONAL_INFO } from "@/data/projects";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#263041] bg-[#101720]">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 h-16">
        <Link
          href="/"
          className="font-mono text-sm font-bold tracking-tight text-[#F3F7FB] hover:text-[#5FE3D2] transition-colors"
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
            className="text-[#C2CEDA] hover:text-[#F3F7FB] transition-all duration-200 hover:scale-110"
          >
            <GithubIcon className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#5FE3D2] hover:text-[#B7FFF5] border border-[#3DD6C3]/40 bg-[#3DD6C3]/10 hover:bg-[#3DD6C3]/16 hover:border-[#3DD6C3] rounded-md px-3 py-1.5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(61,214,195,0.18)] active:scale-95"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Email</span>
            <ArrowUpRight className="h-3 w-3 text-[#3DD6C3]" aria-hidden="true" />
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
