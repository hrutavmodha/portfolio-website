import React from "react";
import Link from "next/link";
import { FiArrowUpRight, FiFileText, FiHome, FiMail } from "react-icons/fi";
import { FaGithub } from "react-icons/fa";
import MobileNav from "@/components/MobileNav";
import DesktopNav from "@/components/DesktopNav";
import { NAV_LINKS, PERSONAL_INFO } from "@/data/projects";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#263041] bg-[#101720]">
      <div className="mx-auto flex w-full items-center justify-between px-8 sm:px-10 lg:px-14 h-16">
        <Link
          href="/"
          aria-label="Go to homepage"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#C2CEDA] hover:text-[#F3F7FB] hover:bg-[#1D2633] transition-all duration-200"
        >
          <FiHome className="h-4 w-4" aria-hidden="true" />
        </Link>

        <DesktopNav links={NAV_LINKS} />

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#D7E1EA] hover:text-[#F3F7FB] border border-[#344253] bg-[#0F151C] hover:bg-[#1F2935] hover:border-[#7DD3FC]/60 rounded-md px-3 py-1.5 transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
          >
            <FaGithub className="h-3.5 w-3.5" aria-hidden="true" />
            <span>GitHub</span>
          </a>
          <a
            href={PERSONAL_INFO.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#D7E1EA] hover:text-[#F3F7FB] border border-[#344253] bg-[#0F151C] hover:bg-[#1F2935] hover:border-[#7DD3FC]/60 rounded-md px-3 py-1.5 transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
          >
            <FiFileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume</span>
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#BAE6FD] hover:text-[#E0F2FE] border border-[#7DD3FC]/40 bg-[#7DD3FC]/10 hover:bg-[#7DD3FC]/16 hover:border-[#7DD3FC] rounded-md px-3 py-1.5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(125,211,252,0.18)] active:scale-95"
          >
            <FiMail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Email</span>
            <FiArrowUpRight className="h-3 w-3 text-[#7DD3FC]" aria-hidden="true" />
          </a>
        </div>

        <MobileNav
          links={NAV_LINKS}
          githubUrl={PERSONAL_INFO.github}
          email={PERSONAL_INFO.email}
          linkedinUrl={PERSONAL_INFO.linkedin}
          resumeUrl={PERSONAL_INFO.resumeUrl}
        />
      </div>
    </header>
  );
}
