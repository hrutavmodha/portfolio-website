"use client";

import React, { useEffect, useRef, useState } from "react";
import { Menu, X, ArrowUpRight, ChevronRight } from "lucide-react";
import GithubIcon from "@/components/icons/GithubIcon";
import type { NavLink } from "@/data/projects";

interface MobileNavProps {
  links: NavLink[];
  githubUrl: string;
  email: string;
}

export default function MobileNav({ links, githubUrl, email }: MobileNavProps) {
  const [isOpen, setIsOpen] = useState(false);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (!isOpen) {
      if (wasOpenRef.current) {
        toggleButtonRef.current?.focus();
      }
      wasOpenRef.current = false;
      return;
    }

    wasOpenRef.current = true;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      <button
        ref={toggleButtonRef}
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Open navigation menu"
        aria-expanded={isOpen}
        aria-controls="mobile-nav-drawer"
        className="md:hidden flex items-center justify-center w-11 h-11 -mr-2 rounded-xl text-slate-200 hover:text-white hover:bg-[#182e50] active:scale-90 transition-all cursor-pointer select-none"
      >
        <Menu className="h-6 w-6 text-slate-200 block" aria-hidden="true" />
      </button>

      {isOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="md:hidden fixed inset-0 z-50 flex flex-col bg-[#12233f]"
        >
          <div className="h-16 px-6 bg-[#12233f] border-b border-[#24426f] flex items-center justify-between shrink-0">
            <span className="font-mono text-sm font-bold text-white">Menu</span>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close navigation menu"
              className="w-11 h-11 -mr-2 flex items-center justify-center rounded-xl text-amber-300 hover:bg-[#182e50] active:scale-90 transition-all cursor-pointer"
            >
              <X className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>

          <div className="flex-1 px-6 py-6 space-y-5 overflow-y-auto">
            <nav aria-label="Mobile navigation" className="space-y-2">
              {links.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-between py-3.5 px-4 rounded-xl text-base font-semibold text-slate-200 hover:text-white hover:bg-[#182e50] active:bg-[#1f3b66] transition-all border border-[#284c7e]/40"
                >
                  <span className="flex items-center gap-3">
                    <span className={`h-2.5 w-2.5 rounded-full ${link.dotColor}`} aria-hidden="true" />
                    <span>{link.name}</span>
                  </span>
                  <ChevronRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
                </a>
              ))}
            </nav>

            <div className="pt-4 border-t border-[#24426f] flex items-center justify-between gap-3">
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-3 rounded-xl border border-[#284c7e] bg-[#182e50] text-sm font-medium text-slate-200 hover:text-white active:scale-95 transition-all"
              >
                <GithubIcon className="h-4 w-4" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
              </a>

              <a
                href={`mailto:${email}`}
                onClick={() => setIsOpen(false)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl border border-amber-400/50 bg-amber-400/10 text-sm font-mono font-medium text-amber-300 hover:bg-amber-400/20 active:scale-95 transition-all"
              >
                <span>Email Me</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
