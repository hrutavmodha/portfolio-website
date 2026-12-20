"use client";

import { useEffect, useState } from "react";
import type { NavLink } from "@/data/projects";

const HEADER_OFFSET_PX = 120;
const BOTTOM_THRESHOLD_PX = 4;

export function useActiveSection(links: NavLink[]): string {
  const [activeHref, setActiveHref] = useState("");

  useEffect(() => {
    const sections = links
      .map((link) => {
        const id = link.href.slice(1);
        const element = document.getElementById(id);
        return element ? { href: link.href, element } : null;
      })
      .filter((item): item is { href: string; element: HTMLElement } => item !== null);

    if (sections.length === 0) {
      return;
    }

    let rafId = 0;

    const computeActive = () => {
      rafId = 0;
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - BOTTOM_THRESHOLD_PX;

      if (atBottom) {
        setActiveHref(sections[sections.length - 1].href);
        return;
      }

      let current = "";
      for (const section of sections) {
        if (section.element.getBoundingClientRect().top <= HEADER_OFFSET_PX) {
          current = section.href;
        }
      }
      setActiveHref(current);
    };

    const scheduleUpdate = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(computeActive);
      }
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [links]);

  return activeHref;
}
