"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import type { NavLink } from "@/data/projects";

const BOTTOM_THRESHOLD_PX = 4;

function getActivationOffset(): number {
  if (typeof window === "undefined") {
    return 140;
  }

  // Switch slightly before a section hits the very top so the active state
  // feels responsive while scrolling down through tall sections.
  return Math.max(120, Math.min(220, Math.round(window.innerHeight * 0.28)));
}

function extractHomeSectionId(href: string): string | null {
  if (href.startsWith("/#")) {
    return href.slice(2);
  }
  if (href.startsWith("#")) {
    return href.slice(1);
  }
  return null;
}

export function useActiveSection(links: NavLink[]): string {
  const pathname = usePathname();
  const [homeActiveHref, setHomeActiveHref] = useState("");

  useEffect(() => {
    if (pathname !== "/") {
      return;
    }

    const sections = links
      .map((link) => {
        const id = extractHomeSectionId(link.href);
        if (!id) {
          return null;
        }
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
        setHomeActiveHref(sections[sections.length - 1].href);
        return;
      }

      const activationOffset = getActivationOffset();
      let current = "";
      for (const section of sections) {
        if (section.element.getBoundingClientRect().top <= activationOffset) {
          current = section.href;
        }
      }
      setHomeActiveHref(current);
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
  }, [links, pathname]);

  if (pathname !== "/") {
    const matchedRoute = links.find(
      (link) =>
        !extractHomeSectionId(link.href) &&
        (pathname === link.href || pathname.startsWith(`${link.href}/`))
    );
    return matchedRoute?.href ?? "";
  }

  return homeActiveHref;
}
