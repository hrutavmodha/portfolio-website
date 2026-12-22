"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { FiFileText, FiMenu, FiX, FiArrowUpRight, FiChevronRight, FiMail } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import type { NavLink } from "@/data/projects";
import { useActiveSection } from "@/lib/useActiveSection";

interface MobileNavProps {
  links: NavLink[];
  githubUrl: string;
  email: string;
  linkedinUrl: string;
  resumeUrl: string;
}

interface ActiveBarState {
  top: number;
  height: number;
  colorClass: string;
  visible: boolean;
}

const INITIAL_ACTIVE_BAR: ActiveBarState = {
  top: 0,
  height: 0,
  colorClass: "bg-[#7DD3FC]",
  visible: false,
};

export default function MobileNav({ links, githubUrl, email, linkedinUrl, resumeUrl }: MobileNavProps) {
  const [isOpen, setIsOpen] = useState(false);
  const activeHref = useActiveSection(links);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);
  const linkRefs = useRef<Map<string, HTMLAnchorElement>>(new Map());
  const [activeBar, setActiveBar] = useState<ActiveBarState>(INITIAL_ACTIVE_BAR);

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
    const focusRafId = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.cancelAnimationFrame(focusRafId);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  useEffect(() => {
    const updateBar = () => {
      const activeLink = links.find((link) => link.href === activeHref);
      const activeEl = activeHref ? linkRefs.current.get(activeHref) : undefined;

      if (!activeLink || !activeEl) {
        setActiveBar((prev) => (prev.visible ? { ...prev, visible: false } : prev));
        return;
      }

      setActiveBar({
        top: activeEl.offsetTop + 10,
        height: Math.max(activeEl.offsetHeight - 20, 0),
        colorClass: activeLink.dotColor,
        visible: true,
      });
    };

    const rafId = window.requestAnimationFrame(updateBar);
    window.addEventListener("resize", updateBar, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", updateBar);
    };
  }, [activeHref, isOpen, links]);

  return (
    <>
      <button
        ref={toggleButtonRef}
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Open navigation menu"
        aria-expanded={isOpen}
        aria-controls="mobile-nav-drawer"
        className="md:hidden flex items-center justify-center w-11 h-11 -mr-2 rounded-xl text-[#D7E1EA] hover:text-[#F3F7FB] hover:bg-[#1D2633] active:scale-90 transition-all cursor-pointer select-none"
      >
        <FiMenu className="h-6 w-6 text-[#D7E1EA] block" aria-hidden="true" />
      </button>

      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={() => setIsOpen(false)}
        className={`md:hidden fixed inset-0 z-50 bg-black/70 transition-opacity duration-500 ease-out motion-reduce:transition-none ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Sliding Drawer */}
      <div
        id="mobile-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        aria-hidden={!isOpen}
        inert={!isOpen}
        style={{
          transform: isOpen ? "translate3d(0, 0, 0)" : "translate3d(100%, 0, 0)",
        }}
        className={`md:hidden fixed top-0 right-0 bottom-0 z-50 w-72 max-w-[85vw] flex flex-col bg-[#0B0F14] border-l border-[#263041] shadow-2xl shadow-black/60 will-change-transform transition-[transform,visibility] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          isOpen ? "visible" : "invisible pointer-events-none"
        }`}
      >
        <div className="h-16 px-6 bg-[#101720] border-b border-[#263041] flex items-center justify-between shrink-0">
          <span className="font-mono text-sm font-bold text-[#F3F7FB]">FiMenu</span>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close navigation menu"
            className="w-11 h-11 -mr-2 flex items-center justify-center rounded-xl text-[#BAE6FD] hover:bg-[#1D2633] active:scale-90 transition-all cursor-pointer"
          >
            <FiX className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 px-6 py-6 space-y-5 overflow-y-auto">
          <nav aria-label="Mobile navigation" className="relative space-y-2">
            <span
              aria-hidden="true"
              style={{
                transform: `translateY(${activeBar.top}px)`,
                height: `${activeBar.height}px`,
              }}
              className={`pointer-events-none absolute left-0 top-0 w-1 rounded-full z-10 transition-[transform,height,opacity,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                activeBar.colorClass
              } ${activeBar.visible ? "opacity-100" : "opacity-0"}`}
            />

            {links.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <Link
                  key={link.name}
                  ref={(node) => {
                    if (node) {
                      linkRefs.current.set(link.href, node);
                    } else {
                      linkRefs.current.delete(link.href);
                    }
                  }}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center justify-between py-3.5 px-4 rounded-xl text-base font-semibold hover:bg-[#141A22] active:bg-[#1A222D] transition-[color,background-color,border-color] duration-500 ease-out motion-reduce:transition-none border ${
                    isActive
                      ? `${link.activeColor} bg-[#141A22] border-[#344253]`
                      : "text-[#D7E1EA] hover:text-[#F3F7FB] border-[#263041]"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className={`h-2.5 w-2.5 rounded-full ${link.dotColor}`} aria-hidden="true" />
                    <span>{link.name}</span>
                  </span>
                  <FiChevronRight className="h-4 w-4 text-[#9AA7B5]" aria-hidden="true" />
                </Link>
              );
            })}
          </nav>

          <div className="pt-4 border-t border-[#1D2633] space-y-3">
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-3 rounded-xl border border-[#263041] bg-[#141A22] text-sm font-medium text-[#D7E1EA] hover:text-[#F3F7FB] active:scale-95 transition-all"
            >
              <FaGithub className="h-4 w-4" aria-hidden="true" />
              <span>GitHub</span>
              <FiArrowUpRight className="h-3.5 w-3.5 text-[#7DD3FC]" aria-hidden="true" />
            </a>

            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-3 rounded-xl border border-[#263041] bg-[#141A22] text-sm font-medium text-[#D7E1EA] hover:text-[#F3F7FB] active:scale-95 transition-all"
            >
              <FaLinkedin className="h-4 w-4" aria-hidden="true" />
              <span>LinkedIn</span>
              <FiArrowUpRight className="h-3.5 w-3.5 text-[#7DD3FC]" aria-hidden="true" />
            </a>

            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-3 rounded-xl border border-[#263041] bg-[#141A22] text-sm font-medium text-[#D7E1EA] hover:text-[#F3F7FB] active:scale-95 transition-all"
            >
              <FiFileText className="h-4 w-4" aria-hidden="true" />
              <span>Resume</span>
              <FiArrowUpRight className="h-3.5 w-3.5 text-[#7DD3FC]" aria-hidden="true" />
            </a>

            <a
              href={`mailto:${email}`}
              onClick={() => setIsOpen(false)}
              className="w-full inline-flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl border border-[#7DD3FC]/40 bg-[#7DD3FC]/10 text-sm font-mono font-medium text-[#BAE6FD] hover:bg-[#7DD3FC]/16 hover:border-[#7DD3FC] active:scale-95 transition-all"
            >
              <FiMail className="h-4 w-4" aria-hidden="true" />
              <span>Email Me</span>
              <FiArrowUpRight className="h-3.5 w-3.5 text-[#7DD3FC]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
