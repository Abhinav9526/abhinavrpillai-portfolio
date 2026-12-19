"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

interface SectionWrapperProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  disableTransform?: boolean;
}

const SectionWrapper = ({ id, className, children, disableTransform = false, ...props }: SectionWrapperProps) => {
  const ref = useRef<HTMLElement>(null);
  const isHero = id === "hero";

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 0.35"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.88, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [80, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.15, 0.75, 1]);

  return (
    <section
      ref={ref}
      id={id}
      className={cn("relative w-full", className)}
      {...props}
    >
      <motion.div
        style={isHero || disableTransform ? undefined : { scale, y, opacity }}
        className={cn(
          "w-full h-full",
          !isHero && !disableTransform && "will-change-transform origin-top"
        )}
      >
        {children}
      </motion.div>
    </section>
  );
};

export default SectionWrapper;
