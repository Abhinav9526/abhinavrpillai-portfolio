"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { playSargamNote } from "@/lib/sounds";

type CharacterKind = "guide-walk" | "qa-walk" | "cleaner-walk";

interface SectionScript {
  id: string;
  sprite: CharacterKind;
  facingRight: boolean;
  from: number;
  to: number;
  walkQuip: string;
  pauseQuip: string;
  badgeColor: string;
}

const SECTION_SCRIPTS: Record<string, SectionScript> = {
  hero: {
    id: "hero",
    sprite: "guide-walk",
    facingRight: true,
    from: -15,
    to: 112,
    walkQuip: "📋 Reviewing Abhinav's profile...",
    pauseQuip: "📄 Click VIEW RESUME for 1-page PDF!",
    badgeColor: "bg-yellow-300 text-slate-950",
  },
  skills: {
    id: "skills",
    sprite: "guide-walk",
    facingRight: false,
    from: 112,
    to: -15,
    walkQuip: "🔍 Inspecting Tech Stack...",
    pauseQuip: "🎹 Hover any skill card for Sargam notes!",
    badgeColor: "bg-pink-300 text-slate-950",
  },
  experience: {
    id: "experience",
    sprite: "guide-walk",
    facingRight: true,
    from: -15,
    to: 112,
    walkQuip: "💼 Checking Career Quest...",
    pauseQuip: "⚡ Thoughtline • AI, Fleet Ops & Power BI!",
    badgeColor: "bg-cyan-300 text-slate-950",
  },
  projects: {
    id: "projects",
    sprite: "guide-walk",
    facingRight: false,
    from: 112,
    to: -15,
    walkQuip: "🎭 Running Playwright E2E...",
    pauseQuip: "✅ Keycloak, Cerbos & E2E Verified!",
    badgeColor: "bg-emerald-300 text-slate-950",
  },
  contact: {
    id: "contact",
    sprite: "guide-walk",
    facingRight: true,
    from: -15,
    to: 112,
    walkQuip: "✨ Wrapping up your tour...",
    pauseQuip: "🎙️ Try 'Call Abhinav' to interview his AI!",
    badgeColor: "bg-yellow-300 text-slate-950",
  },
};

export default function ComicCrew() {
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [isVisible, setIsVisible] = useState(false);
  const [posX, setPosX] = useState(-15);
  const [frame, setFrame] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [customQuip, setCustomQuip] = useState<string | null>(null);
  const runIdRef = useRef(0);

  const script = SECTION_SCRIPTS[activeSection] || SECTION_SCRIPTS.hero;

  // Detect which section the user scrolled into
  useEffect(() => {
    const ids = Object.keys(SECTION_SCRIPTS);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-30% 0px -45% 0px", threshold: 0 }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // 4-frame walk cycle while moving, 2-frame wave cycle while standing
  useEffect(() => {
    if (!isVisible) return;
    const interval = setInterval(() => {
      setFrame((f) => (f + 1) % (isPaused ? 2 : 4));
    }, isPaused ? 260 : 190);
    return () => clearInterval(interval);
  }, [isVisible, isPaused]);

  // Run section-aware Enter -> Pause & Report -> Exit choreography
  useEffect(() => {
    const myRunId = ++runIdRef.current;
    let rafId: number;
    let pauseTimer: NodeJS.Timeout;
    const s = SECTION_SCRIPTS[activeSection] || SECTION_SCRIPTS.hero;

    setIsVisible(true);
    setIsPaused(false);
    setCustomQuip(null);
    setPosX(s.from);

    const midX = 46;
    const animateSegment = (
      startX: number,
      endX: number,
      duration: number,
      onDone: () => void
    ) => {
      const startTime = performance.now();
      const step = (now: number) => {
        if (runIdRef.current !== myRunId) return;
        const t = Math.min(1, (now - startTime) / duration);
        const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        setPosX(startX + (endX - startX) * eased);
        if (t < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          onDone();
        }
      };
      rafId = requestAnimationFrame(step);
    };

    // 1. Walk in (relaxed pace)
    animateSegment(s.from, midX, 6200, () => {
      if (runIdRef.current !== myRunId) return;
      // 2. Pause & deliver meaningful section tip
      setIsPaused(true);
      pauseTimer = setTimeout(() => {
        if (runIdRef.current !== myRunId) return;
        setIsPaused(false);
        // 3. Walk off-screen
        animateSegment(midX, s.to, 6200, () => {
          if (runIdRef.current !== myRunId) return;
          setIsVisible(false);
        });
      }, 2800);
    });

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(pauseTimer);
    };
  }, [activeSection]);

  const activeQuip = customQuip ?? (isPaused ? script.pauseQuip : script.walkQuip);

  return (
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden select-none">
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ transform: `translate3d(${posX}vw, 0, 0)` }}
            className="pointer-events-auto fixed bottom-1 left-0 flex flex-col items-center cursor-pointer will-change-transform"
            onClick={() => {
              playSargamNote(Object.keys(SECTION_SCRIPTS).indexOf(activeSection) + 2);
              setCustomQuip("💛 Thanks HR! Let's connect!");
            }}
            title="Click character!"
          >
            {/* True Manga / Comic Speech Bubble with Pointed Tail */}
            <motion.div
              key={activeQuip}
              initial={{ scale: 0.85, y: 6 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 320, damping: 20 }}
              className="relative mb-2 z-10"
            >
              {/* Bubble Body (inline badge so it never overlaps text) */}
              <div
                className={`px-3 py-1.5 rounded-2xl border-[2.5px] border-slate-950 shadow-[4px_4px_0px_#0f172a] text-[11px] font-extrabold tracking-tight whitespace-nowrap flex items-center gap-2 ${
                  isPaused ? script.badgeColor : "bg-white text-slate-950"
                }`}
              >
                <span className="px-1.5 py-0.5 rounded-md bg-indigo-600 text-white border border-slate-950 font-mono text-[9px] font-black uppercase tracking-wider shrink-0">
                  {isPaused ? "HR TIP" : "GUIDE"}
                </span>
                <span>{activeQuip}</span>
              </div>

              {/* Pointed Comic Speech Tail */}
              <svg
                width="16"
                height="10"
                viewBox="0 0 16 10"
                className="mx-auto -mt-[2px] block"
              >
                <path
                  d="M2 0 L8 9 L14 0"
                  fill={
                    isPaused
                      ? activeSection === "skills"
                        ? "#f9a8d4"
                        : activeSection === "experience"
                        ? "#67e8f9"
                        : activeSection === "projects"
                        ? "#6ee7b7"
                        : "#fde047"
                      : "#ffffff"
                  }
                  stroke="#0f172a"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
                {/* Cover top border seam */}
                <line
                  x1="3"
                  y1="0"
                  x2="13"
                  y2="0"
                  stroke={
                    isPaused
                      ? activeSection === "skills"
                        ? "#f9a8d4"
                        : activeSection === "experience"
                        ? "#67e8f9"
                        : activeSection === "projects"
                        ? "#6ee7b7"
                        : "#fde047"
                      : "#ffffff"
                  }
                  strokeWidth="3"
                />
              </svg>
            </motion.div>

            <div
              className="relative flex flex-col items-center"
              style={{
                transform: isPaused
                  ? "scaleX(1)"
                  : `scaleX(${script.facingRight ? 1 : -1})`,
              }}
            >
              {isPaused ? (
                /* Standing body stays still while ONLY her raised arm/hand waves around her shoulder pivot */
                <div className="relative w-20 h-20 select-none">
                  <img
                    src="/assets/anime-crew/wave-0.png"
                    alt="Anime Character Standing"
                    style={{
                      clipPath:
                        "polygon(35% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 42%, 35% 42%)",
                    }}
                    className="w-20 h-20 object-contain drop-shadow-[0_3px_3px_rgba(15,23,42,0.25)] select-none"
                  />
                  <motion.img
                    src="/assets/anime-crew/wave-0.png"
                    alt="Anime Character Waving Hand"
                    animate={{ rotate: [-14, 14, -14] }}
                    transition={{ duration: 0.45, repeat: Infinity, ease: "easeInOut" }}
                    style={{
                      clipPath: "polygon(0% 0%, 35% 0%, 35% 42%, 0% 42%)",
                      transformOrigin: "35% 41%",
                    }}
                    className="absolute inset-0 w-20 h-20 object-contain drop-shadow-[0_3px_3px_rgba(15,23,42,0.25)] select-none"
                  />
                </div>
              ) : (
                <img
                  src={`/assets/anime-crew/${script.sprite}-${frame}.png`}
                  alt="Anime Character Walking"
                  className="w-20 h-20 object-contain drop-shadow-[0_3px_3px_rgba(15,23,42,0.25)] select-none"
                />
              )}
              <div className="w-12 h-2 -mt-1 rounded-full bg-slate-950/25 blur-[1px]" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
