"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Copy, Check, AlertCircle } from "lucide-react";
import GithubIcon from "@/components/icons/GithubIcon";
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
    <section id="contact" className="py-20 border-b border-[#24426f]">
      <div className="mx-auto max-w-5xl px-6">
        <div className="max-w-xl space-y-5 rounded-2xl border border-[#284c7e] bg-[#182e50] p-6 sm:p-8 transition-all duration-300 ease-out hover:border-sky-400 hover:bg-[#1f3b66] shadow-md shadow-[#0c192d]/50 hover:shadow-[0_14px_35px_-4px_rgba(56,189,248,0.22)] hover:-translate-y-1">
          <h2 className="text-xl font-bold tracking-tight text-white font-mono flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-sky-400" aria-hidden="true"></span>
            <span>Contact</span>
          </h2>
          <p className="text-sm text-slate-200 leading-relaxed">
            Interested in chatting about compilers, web runtimes, projects, or work opportunities?
            Feel free to reach out directly.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4 text-sm font-mono">
            <div className="flex items-center gap-2">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="text-sky-300 hover:text-sky-200 font-semibold underline underline-offset-4 decoration-sky-400/50 hover:decoration-sky-200 transition-colors"
              >
                {PERSONAL_INFO.email}
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="text-slate-300 hover:text-white transition-all duration-200 p-1.5 rounded-lg border border-[#2d5288] bg-[#12233f] hover:bg-[#203f6d] hover:border-sky-400 active:scale-95 cursor-pointer shadow-xs"
                title={copyStatus === "error" ? "Could not copy email address" : "Copy email address"}
                aria-label="Copy email address"
              >
                {copyStatus === "copied" ? (
                  <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                ) : copyStatus === "error" ? (
                  <AlertCircle className="h-4 w-4 text-rose-400" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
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

            <span className="hidden sm:inline text-[#284c7e]" aria-hidden="true">|</span>

            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-purple-300 hover:text-purple-200 font-medium transition-all duration-200 hover:-translate-y-0.5"
            >
              <GithubIcon className="h-4 w-4" />
              <span>github.com/{PERSONAL_INFO.handle}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-purple-400" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
