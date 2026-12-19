"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import SmoothScroll from "@/components/smooth-scroll";
import { SKILLS, EXPERIENCE } from "@/data/constants";
import projects from "@/data/projects";
import { config } from "@/data/config";
import { playSargamNote, playScrambleResolve } from "@/lib/sounds";
import { ArrowUpRight, FileText, Mail, Sparkles } from "lucide-react";
import ComicCrew from "@/components/comic-crew";
import ComicCrewHeadline from "@/components/comic-crew-headline";

const PANEL_COLORS = [
  "bg-white dark:bg-slate-900 dark:text-slate-50",
  "bg-cyan-300",
  "bg-yellow-300",
  "bg-pink-300",
  "bg-emerald-300",
];

function ComicPanel({
  children,
  colorClass = "bg-white dark:bg-slate-900 dark:text-slate-50",
  rotate = 0,
  className = "",
}: {
  children: React.ReactNode;
  colorClass?: string;
  rotate?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotate: rotate * 1.6, scale: 0.92 }}
      whileInView={{ opacity: 1, y: 0, rotate, scale: 1 }}
      whileHover={{ y: -6, rotate: rotate * -0.5, scale: 1.02 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
      className={`${colorClass} text-slate-950 border-[3px] border-slate-950 dark:border-amber-300 shadow-[6px_6px_0px_#0f172a] dark:shadow-[6px_6px_0px_#6366f1] rounded-2xl p-5 sm:p-6 ${className}`}
    >
      {children}
    </motion.div>
  );
}

export default function ComicPortfolio() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const panel1X = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const panel2Y = useTransform(scrollYProgress, [0, 1], [0, -35]);
  const panel3X = useTransform(scrollYProgress, [0, 1], [0, 50]);

  const skillList = Object.values(SKILLS).filter(
    (s) => !["Copilot", "GitHub Copilot"].includes(s.label)
  );

  return (
    <SmoothScroll>
      <ComicCrew />
      <div
        className="min-h-screen bg-[#fffbeb] dark:bg-[#0b1120] text-slate-950 dark:text-slate-50 pt-28 sm:pt-32 pb-24 px-4 sm:px-8 overflow-x-clip transition-colors duration-300"
        style={{
          backgroundImage:
            "radial-gradient(rgba(99, 102, 241, 0.22) 1.5px, transparent 1.5px)",
          backgroundSize: "14px 14px",
        }}
      >
        <div className="max-w-6xl mx-auto space-y-24">
          {/* =========================================================
              ISSUE #01: HERO COMIC STRIP
          ========================================================= */}
          <section id="hero" ref={heroRef} className="space-y-8 pt-4">
            {/* Top Comic Ribbon */}
            <div className="flex flex-wrap items-center justify-end gap-4">
              <motion.span
                initial={{ x: 30, opacity: 0, rotate: 4 }}
                animate={{ x: 0, opacity: 1, rotate: 2 }}
                className="inline-block px-4 py-1.5 bg-pink-400 text-white border-[3px] border-slate-950 shadow-[4px_4px_0px_#0f172a] font-mono text-xs sm:text-sm font-black uppercase tracking-wider"
              >
                POW! HIRE READY
              </motion.span>
            </div>

            {/* Speech Bubble Headline */}
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 220, damping: 18 }}
              className="relative bg-white dark:bg-slate-900 border-[3px] border-slate-950 dark:border-amber-300 shadow-[8px_8px_0px_#0f172a] dark:shadow-[8px_8px_0px_#6366f1] rounded-3xl p-6 sm:p-10"
            >
              <div className="text-xs font-mono font-black text-indigo-600 dark:text-cyan-400 uppercase tracking-widest mb-2">
                FULL-STACK &amp; AI ENGINEER • KERALA, INDIA
              </div>
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tighter leading-[0.95] uppercase text-slate-950 dark:text-white">
                &ldquo;HEY HR! I&apos;M{" "}
                <span className="inline-block bg-yellow-300 text-slate-950 px-2 border-2 border-slate-950 -rotate-1">
                  ABHINAV
                </span>{" "}
                R PILLAI!&rdquo;
              </h1>
              <div className="mt-4">
                <ComicCrewHeadline />
              </div>
              <p className="mt-2 text-sm sm:text-base font-semibold text-slate-700 dark:text-slate-300 max-w-2xl">
                I turn messy ideas into fast, scalable web apps, AI voice agents,
                Playwright-tested platforms, and interactive dashboards.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/resume"
                  onClick={() => playScrambleResolve()}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-black text-sm border-[3px] border-slate-950 shadow-[4px_4px_0px_#0f172a] hover:-translate-y-0.5 transition-transform"
                >
                  <FileText className="w-4 h-4" />
                  VIEW RESUME
                </Link>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-300 text-slate-950 font-black text-sm border-[3px] border-slate-950 shadow-[4px_4px_0px_#0f172a] hover:-translate-y-0.5 transition-transform"
                >
                  <Sparkles className="w-4 h-4" />
                  SEE PROJECTS
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-yellow-300 text-slate-950 font-black text-sm border-[3px] border-slate-950 shadow-[4px_4px_0px_#0f172a] hover:-translate-y-0.5 transition-transform"
                >
                  <Mail className="w-4 h-4" />
                  HIRE ME!
                </a>
              </div>
            </motion.div>

            {/* 3-Panel Hero Comic Strip (Exact Screenshot Vibe) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
              <motion.div style={{ x: panel1X }}>
                <ComicPanel colorClass="bg-white dark:bg-slate-900 dark:text-slate-50" rotate={-2}>
                  <div className="text-xs font-black text-indigo-600 dark:text-cyan-400">PANEL 01</div>
                  <div className="text-xl font-black leading-tight mt-1">
                    &ldquo;I BUILD AI + FULL-STACK!&rdquo;
                  </div>
                  <div className="text-xs font-semibold text-slate-600 dark:text-slate-300 mt-2">
                    React, Next.js, Node, NestJS &amp; C#
                  </div>
                </ComicPanel>
              </motion.div>

              <motion.div style={{ y: panel2Y }}>
                <ComicPanel colorClass="bg-cyan-300" rotate={1.5}>
                  <div className="text-xs font-black text-slate-900">PANEL 02</div>
                  <div className="text-xl font-black leading-tight mt-1">
                    ZAP! END-TO-END WEB APPS
                  </div>
                  <div className="text-xs font-semibold text-slate-800 mt-2">
                    AI Resume, Fleet Ops, E-Commerce &amp; BI
                  </div>
                </ComicPanel>
              </motion.div>

              <motion.div style={{ x: panel3X }}>
                <ComicPanel colorClass="bg-yellow-300" rotate={-1.5}>
                  <div className="text-xs font-black text-rose-600">PANEL 03</div>
                  <div className="text-xl font-black leading-tight mt-1">
                    BOOM! LIVE VOICE AI
                  </div>
                  <div className="text-xs font-semibold text-slate-800 mt-2">
                    Click &ldquo;Call Abhinav&rdquo; bottom-right to interview my AI!
                  </div>
                </ComicPanel>
              </motion.div>
            </div>
          </section>

          {/* =========================================================
              ISSUE #02: TECH STACK STICKERS
          ========================================================= */}
          <section id="skills" className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="px-3 py-1 bg-cyan-300 text-slate-950 border-[3px] border-slate-950 shadow-[4px_4px_0px_#0f172a] font-mono text-xs font-black uppercase -rotate-1">
                ISSUE #02 • SUPERPOWERS
              </span>
              <span className="font-mono text-xs font-bold text-slate-600 dark:text-slate-400">
                HOVER ANY STICKER FOR A SOUND POP!
              </span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight">
              TECH STACK ARSENAL
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {skillList.map((skill, idx) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.85, rotate: idx % 2 === 0 ? -3 : 3 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: idx % 2 === 0 ? -1 : 1 }}
                  whileHover={{ y: -6, rotate: idx % 2 === 0 ? 3 : -3, scale: 1.06 }}
                  viewport={{ once: true, amount: 0.15 }}
                  onMouseEnter={() => playSargamNote(idx)}
                  className="bg-white dark:bg-slate-900 dark:text-slate-50 border-[3px] border-slate-950 dark:border-amber-300 shadow-[4px_4px_0px_#0f172a] dark:shadow-[4px_4px_0px_#6366f1] hover:bg-yellow-300 dark:hover:bg-yellow-300 dark:hover:text-slate-950 hover:shadow-[6px_6px_0px_#4f46e5] rounded-2xl p-4 flex flex-col items-center justify-center gap-2.5 cursor-pointer transition-colors"
                >
                  <img
                    src={skill.icon}
                    alt={skill.label}
                    className="w-10 h-10 object-contain select-none"
                    loading="lazy"
                  />
                  <span className="text-xs sm:text-sm font-black text-center">
                    {skill.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </section>

          {/* =========================================================
              ISSUE #03: EXPERIENCE CHAPTERS
          ========================================================= */}
          <section id="experience" className="space-y-6">
            <span className="inline-block px-3 py-1 bg-pink-400 text-white border-[3px] border-slate-950 shadow-[4px_4px_0px_#0f172a] font-mono text-xs font-black uppercase rotate-1">
              ISSUE #03 • ORIGIN STORY
            </span>
            <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight">
              CAREER QUEST LOG
            </h2>

            <div className="space-y-6">
              {EXPERIENCE.map((exp, idx) => (
                <ComicPanel
                  key={exp.id}
                  colorClass={PANEL_COLORS[idx % PANEL_COLORS.length]}
                  rotate={idx % 2 === 0 ? -0.8 : 0.8}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div>
                      <span className="text-xs font-mono font-black uppercase text-indigo-700">
                        CHAPTER 0{idx + 1} • {exp.startDate} – {exp.endDate}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-black">
                        {exp.title} — {exp.company}
                      </h3>
                    </div>
                  </div>
                  <ul className="space-y-1.5 text-xs sm:text-sm font-medium text-slate-800 list-disc pl-5">
                    {exp.description.slice(0, 4).map((line, i) => (
                      <li key={i}>{line}</li>
                    ))}
                  </ul>
                </ComicPanel>
              ))}
            </div>
          </section>

          {/* =========================================================
              ISSUE #04: PROJECTS COMIC GALLERY
          ========================================================= */}
          <section id="projects" className="space-y-6">
            <span className="inline-block px-3 py-1 bg-emerald-300 border-[3px] border-slate-950 shadow-[4px_4px_0px_#0f172a] font-mono text-xs font-black uppercase -rotate-1">
              ISSUE #04 • FEATURED WORKS
            </span>
            <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight">
              PROJECT PANELS
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project, idx) => (
                <ComicPanel
                  key={project.id}
                  colorClass={PANEL_COLORS[(idx + 1) % PANEL_COLORS.length]}
                  rotate={idx % 2 === 0 ? -1.5 : 1.5}
                  className="flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs font-mono font-black">
                      <span>PANEL {String(idx + 1).padStart(2, "0")}</span>
                      <span className="px-2 py-0.5 rounded bg-white border-2 border-slate-950">
                        {project.category}
                      </span>
                    </div>
                    <h3 className="text-xl font-black leading-tight">
                      {project.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 pt-2">
                    {project.live && project.live !== "#" && (
                      <Link
                        href={project.live}
                        target="_blank"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-950 text-white text-xs font-black hover:bg-indigo-600 transition-colors"
                      >
                        VISIT LIVE <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    )}
                    {project.github && project.github !== "#" && (
                      <Link
                        href={project.github}
                        target="_blank"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border-2 border-slate-950 text-xs font-black"
                      >
                        CODE
                      </Link>
                    )}
                  </div>
                </ComicPanel>
              ))}
            </div>
          </section>

          {/* =========================================================
              FINAL ISSUE: HIRE ABHINAV!
          ========================================================= */}
          <section id="contact">
            <ComicPanel colorClass="bg-yellow-300" rotate={-0.5} className="text-center p-8 sm:p-12">
              <div className="inline-block px-3 py-1 bg-pink-400 text-white border-2 border-slate-950 font-mono text-xs font-black uppercase mb-3 -rotate-2">
                FINAL ISSUE • TO BE CONTINUED WITH YOUR TEAM!
              </div>
              <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight">
                READY TO TEAM UP?
              </h2>
              <p className="mt-2 text-sm sm:text-base font-semibold text-slate-800 max-w-xl mx-auto">
                Reach out directly or click the floating &ldquo;Call Abhinav&rdquo; button to talk with my live AI voice agent!
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <a
                  href={`mailto:${config.email}`}
                  className="px-6 py-3 rounded-xl bg-indigo-600 text-white font-black text-sm border-[3px] border-slate-950 shadow-[5px_5px_0px_#0f172a] hover:-translate-y-0.5 transition-transform"
                >
                  EMAIL: {config.email}
                </a>
                <Link
                  href={config.social.linkedin}
                  target="_blank"
                  className="px-6 py-3 rounded-xl bg-white text-slate-950 font-black text-sm border-[3px] border-slate-950 shadow-[5px_5px_0px_#0f172a] hover:-translate-y-0.5 transition-transform"
                >
                  LINKEDIN →
                </Link>
              </div>
            </ComicPanel>
          </section>
        </div>
      </div>
    </SmoothScroll>
  );
}
