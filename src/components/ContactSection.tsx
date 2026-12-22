"use client";

import React, { useEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiCheck, FiAlertCircle, FiCopy, FiFileText, FiMail } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { PERSONAL_INFO } from "@/data/projects";
import { copyTextToClipboard } from "@/lib/clipboard";

type CopyStatus = "idle" | "copied" | "error";

export default function ContactSection() {
  const [copyStatus, setCopyStatus] = useState<CopyStatus>("idle");
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    if (resetTimerRef.current !== null) {
      clearTimeout(resetTimerRef.current);
    }

    const result = await copyTextToClipboard(PERSONAL_INFO.email);
    setCopyStatus(result);

    resetTimerRef.current = setTimeout(() => {
      setCopyStatus("idle");
      resetTimerRef.current = null;
    }, 2000);
  };

  return (
    <section id="contact" className="py-20">
      <div className="mx-auto w-full px-8 sm:px-10 lg:px-14">
        <div data-reveal>
          <div className="w-full space-y-5 rounded-2xl border border-[#263041] bg-[#141A22] p-6 sm:p-8 transition-all duration-300 ease-out hover:border-[#7DD3FC] hover:bg-[#1A222D] shadow-md shadow-black/30 hover:shadow-[0_14px_35px_-4px_rgba(125,211,252,0.18)] hover:-translate-y-1">
            <h2 className="text-xl font-bold tracking-tight text-[#F3F7FB] font-mono flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#7DD3FC]" aria-hidden="true"></span>
              <span>Contact</span>
            </h2>
            <p className="text-sm text-[#D7E1EA] leading-relaxed">
              Interested in chatting about compilers, web runtimes, projects, or work opportunities?
              Feel free to reach out directly.
            </p>

            <div className="pt-2 space-y-4">
              <div className="flex items-center gap-2 text-sm font-mono">
                <FiMail className="h-4 w-4 text-[#7DD3FC]" aria-hidden="true" />
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="text-[#BAE6FD] hover:text-[#E0F2FE] font-semibold underline underline-offset-4 decoration-[#7DD3FC]/50 hover:decoration-[#E0F2FE] transition-colors"
                >
                  {PERSONAL_INFO.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="text-[#C2CEDA] hover:text-[#F3F7FB] transition-all duration-200 p-1.5 rounded-lg border border-[#344253] bg-[#0F151C] hover:bg-[#1F2935] hover:border-[#7DD3FC] active:scale-95 cursor-pointer shadow-xs"
                  title={copyStatus === "error" ? "Could not copy email address" : "Copy email address"}
                  aria-label="Copy email address"
                >
                  {copyStatus === "copied" ? (
                    <FiCheck className="h-4 w-4 text-[#7DD3FC]" aria-hidden="true" />
                  ) : copyStatus === "error" ? (
                    <FiAlertCircle className="h-4 w-4 text-[#7DD3FC]" aria-hidden="true" />
                  ) : (
                    <FiCopy className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
                <span role="status" aria-live="polite" className="sr-only">
                  {copyStatus === "copied"
                    ? "Email address copied to clipboard."
                    : copyStatus === "error"
                    ? "Failed to copy email address to clipboard."
                    : ""}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-sm font-mono">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#BAE6FD] hover:text-[#E0F2FE] font-medium transition-all duration-200 hover:-translate-y-0.5"
                >
                  <FaGithub className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub</span>
                  <FiArrowUpRight className="h-3.5 w-3.5 text-[#7DD3FC]" aria-hidden="true" />
                </a>

                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#BAE6FD] hover:text-[#E0F2FE] font-medium transition-all duration-200 hover:-translate-y-0.5"
                >
                  <FaLinkedin className="h-4 w-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                  <FiArrowUpRight className="h-3.5 w-3.5 text-[#7DD3FC]" aria-hidden="true" />
                </a>

                <a
                  href={PERSONAL_INFO.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#BAE6FD] hover:text-[#E0F2FE] font-medium transition-all duration-200 hover:-translate-y-0.5"
                >
                  <FiFileText className="h-4 w-4" aria-hidden="true" />
                  <span>Resume</span>
                  <FiArrowUpRight className="h-3.5 w-3.5 text-[#7DD3FC]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
