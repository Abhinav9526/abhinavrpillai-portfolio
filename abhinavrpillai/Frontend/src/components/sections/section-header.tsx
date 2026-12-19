"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { motion, useInView, useReducedMotion } from "motion/react";
import { ReactNode, useRef } from "react";
import { useVisualMode } from "@/contexts/visual-mode";

export const SectionHeader = ({
  id,
  title,
  desc,
  className,
}: {
  id: string;
  title: string | ReactNode;
  desc?: string;
  className?: string;
}) => {
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });
  const { visualMode } = useVisualMode();
  const isComic = visualMode === "comic";

  return (
    <div ref={containerRef} className={cn("relative mb-6 sm:mb-8 px-2", className)}>
      {isComic && (
        <div className="flex justify-center mb-2">
          <span className="inline-block px-3 py-0.5 rounded-md bg-amber-300 text-slate-950 border-2 border-slate-950 shadow-[3px_3px_0px_#0f172a] font-mono text-[11px] font-black uppercase -rotate-2">
            POW! #{id}
          </span>
        </div>
      )}
      <Link href={`#${id}`} className="block">
        <div className="overflow-hidden py-1">
          <motion.h2
            initial={shouldReduceMotion ? false : { y: "100%", opacity: 0 }}
            animate={
              shouldReduceMotion || isInView
                ? { y: "0%", opacity: 1 }
                : { y: "100%", opacity: 0 }
            }
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              "text-3xl sm:text-5xl md:text-7xl text-center font-bold",
              "text-foreground tracking-tight will-change-transform",
              isComic && "font-black uppercase tracking-tighter [text-shadow:3px_3px_0px_#fde047]"
            )}
          >
            {title}
          </motion.h2>
        </div>
      </Link>
      {desc && (
        <div className="overflow-hidden mt-2">
          <motion.p
            initial={shouldReduceMotion ? false : { y: "100%", opacity: 0 }}
            animate={
              shouldReduceMotion || isInView
                ? { y: "0%", opacity: 1 }
                : { y: "100%", opacity: 0 }
            }
            transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto line-clamp-4 max-w-3xl font-normal text-sm sm:text-base text-center text-muted-foreground will-change-transform"
          >
            {desc}
          </motion.p>
        </div>
      )}
    </div>
  );
};
