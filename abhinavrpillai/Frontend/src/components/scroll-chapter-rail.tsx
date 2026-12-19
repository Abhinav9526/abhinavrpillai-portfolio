"use client";

import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const CHAPTERS = [
  { id: "hero", num: "01", label: "Intro" },
  { id: "skills", num: "02", label: "Stack" },
  { id: "experience", num: "03", label: "Journey" },
  { id: "education", num: "04", label: "Academia" },
  { id: "projects", num: "05", label: "Works" },
  { id: "contact", num: "06", label: "Connect" },
];

export default function ScrollChapterRail() {
  const [activeId, setActiveId] = useState("hero");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0 }
    );

    CHAPTERS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      aria-label="Page chapters"
      className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col gap-3 select-none"
    >
      {CHAPTERS.map((chapter) => {
        const isActive = activeId === chapter.id;
        return (
          <button
            key={chapter.id}
            onClick={() => scrollToSection(chapter.id)}
            className="group flex items-center justify-end gap-2.5 text-right cursor-pointer"
          >
            <span
              className={cn(
                "font-mono text-[10px] uppercase tracking-widest transition-all duration-300",
                isActive
                  ? "text-primary opacity-100 translate-x-0 font-semibold"
                  : "text-muted-foreground opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0"
              )}
            >
              {chapter.num} {chapter.label}
            </span>
            <span
              className={cn(
                "block rounded-full transition-all duration-300",
                isActive
                  ? "w-6 h-1.5 bg-primary shadow-[0_0_10px_rgba(99,102,241,0.8)]"
                  : "w-2 h-1.5 bg-border group-hover:w-4 group-hover:bg-primary/60"
              )}
            />
          </button>
        );
      })}
    </nav>
  );
}
