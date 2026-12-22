import React from "react";
import { FiArrowUp } from "react-icons/fi";
import { PERSONAL_INFO } from "@/data/projects";

export default function Footer() {
  return (
    <footer className="py-6 bg-[#101720] font-mono text-xs text-[#9AA7B5] border-t border-[#263041]">
      <div className="mx-auto w-full px-8 sm:px-10 lg:px-14 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-[#D7E1EA]">
          &copy; {new Date().getFullYear()} {PERSONAL_INFO.name}
        </p>

        <a
          href="#"
          className="inline-flex items-center gap-1.5 text-[#C2CEDA] hover:text-[#BAE6FD] transition-colors"
        >
          <span>Back to top</span>
          <FiArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
