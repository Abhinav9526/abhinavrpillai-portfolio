"use client";

import React from "react";
import SmoothScroll from "@/components/smooth-scroll";
import { cn } from "@/lib/utils";
import ThreeBackground from "@/components/three-background";
import SkillsSection from "@/components/sections/skills";
import ExperienceSection from "@/components/sections/experience";
import EducationSection from "@/components/sections/education";
import ProjectsSection from "@/components/sections/projects";
import ContactSection from "@/components/sections/contact";
import HeroSection from "@/components/sections/hero";
import SpotlightGlow from "@/components/spotlight-glow";
import AudioPlayer from "@/components/audio-player";
import ScrollChapterRail from "@/components/scroll-chapter-rail";
import ComicPortfolio from "@/components/comic-portfolio";
import { useVisualMode } from "@/contexts/visual-mode";

function MainPage() {
  const { visualMode } = useVisualMode();

  React.useEffect(() => {
    // When opening for the first time, ensure page starts at the top
    if (typeof window !== "undefined") {
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "manual";
      }
      window.scrollTo(0, 0);
    }
  }, []);

  if (visualMode === "comic") {
    return <ComicPortfolio />;
  }

  return (
    <SmoothScroll>
      <ThreeBackground />
      <main className={cn("relative bg-background dark:bg-transparent")}>
        <AudioPlayer />
        <ScrollChapterRail />
        <SpotlightGlow />
        <HeroSection />
        <SkillsSection />
        <ExperienceSection />
        <EducationSection />
        <ProjectsSection />
        <ContactSection />
      </main>
    </SmoothScroll>
  );
}

export default MainPage;
