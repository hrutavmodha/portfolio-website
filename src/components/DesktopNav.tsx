"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { NavLink } from "@/data/projects";
import { useActiveSection } from "@/lib/useActiveSection";

interface DesktopNavProps {
  links: NavLink[];
}

interface IndicatorState {
  left: number;
  width: number;
  colorClass: string;
  visible: boolean;
}

const INITIAL_INDICATOR: IndicatorState = {
  left: 0,
  width: 0,
  colorClass: "bg-[#7DD3FC]",
  visible: false,
};

export default function DesktopNav({ links }: DesktopNavProps) {
  const activeHref = useActiveSection(links);
  const navRef = useRef<HTMLElement>(null);
  const linkRefs = useRef<Map<string, HTMLAnchorElement>>(new Map());
  const [indicator, setIndicator] = useState<IndicatorState>(INITIAL_INDICATOR);

  useEffect(() => {
    const updateIndicator = () => {
      const navEl = navRef.current;
      const activeLink = links.find((link) => link.href === activeHref);
      const activeEl = activeHref ? linkRefs.current.get(activeHref) : undefined;

      if (!navEl || !activeLink || !activeEl) {
        setIndicator((prev) => (prev.visible ? { ...prev, visible: false } : prev));
        return;
      }

      setIndicator({
        left: activeEl.offsetLeft,
        width: activeEl.offsetWidth,
        colorClass: activeLink.dotColor,
        visible: true,
      });
    };

    const rafId = window.requestAnimationFrame(updateIndicator);
    window.addEventListener("resize", updateIndicator, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", updateIndicator);
    };
  }, [activeHref, links]);

  return (
    <nav
      ref={navRef}
      aria-label="Primary navigation"
      className="relative hidden md:flex items-center gap-6"
    >
      {links.map((link) => {
        const isActive = activeHref === link.href;
        const className = `relative py-1 text-sm font-medium transition-colors duration-500 ease-out motion-reduce:transition-none ${
          isActive ? link.activeColor : `text-[#C2CEDA] ${link.hoverColor}`
        }`;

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
            className={className}
          >
            {link.name}
          </Link>
        );
      })}

      <span
        aria-hidden="true"
        style={{
          transform: `translateX(${indicator.left}px)`,
          width: `${indicator.width}px`,
        }}
        className={`pointer-events-none absolute left-0 -bottom-0.5 h-0.5 rounded-full transition-[transform,width,opacity,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          indicator.colorClass
        } ${indicator.visible ? "opacity-100" : "opacity-0"}`}
      />
    </nav>
  );
}
