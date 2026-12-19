"use client";

import React from "react";
import { AnimatePresence, motion } from "motion/react";
import { useVisualMode } from "@/contexts/visual-mode";
import { usePreloader } from "@/components/preloader";
import { Monitor, BookOpen, X } from "lucide-react";
import { playScrambleResolve } from "@/lib/sounds";

export default function ModeSelectorModal() {
  const { showPicker, setVisualMode, closePicker } = useVisualMode();
  const { isLoading } = usePreloader();

  if (isLoading || !showPicker) return null;

  const choose = (mode: "classic" | "comic") => {
    playScrambleResolve();
    setVisualMode(mode);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/75 backdrop-blur-md p-4"
      >
        <motion.div
          initial={{ scale: 0.9, y: 20, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          transition={{ type: "spring", damping: 22, stiffness: 260 }}
          className="relative w-full max-w-2xl rounded-3xl border border-white/15 bg-slate-950/95 p-6 sm:p-8 text-white shadow-2xl"
        >
          <button
            onClick={closePicker}
            aria-label="Close theme selector"
            className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="text-center space-y-2 mb-6">
            <span className="inline-block px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-indigo-300 font-mono text-[11px] uppercase tracking-widest">
              Select Your Experience
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Choose Portfolio Theme
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Pick how you want to explore Abhinav&apos;s work — you can switch anytime from the top bar.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Classic 3D Mode */}
            <motion.button
              whileHover={{ y: -4, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => choose("classic")}
              className="group text-left p-5 rounded-2xl border border-white/15 bg-gradient-to-br from-slate-900 to-indigo-950/70 hover:border-indigo-400 transition-all cursor-pointer flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center text-indigo-300">
                  <Monitor className="w-5 h-5" />
                </div>
                <div className="text-lg font-bold">Classic 3D Space</div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Sleek dark aesthetic with 3D code particles, pinned horizontal projects, and glassmorphism.
                </p>
              </div>
              <span className="text-xs font-mono text-indigo-300 group-hover:translate-x-1 transition-transform">
                Enter Classic →
              </span>
            </motion.button>

            {/* Comic Universe Mode */}
            <motion.button
              whileHover={{ y: -4, scale: 1.01, rotate: -1 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => choose("comic")}
              className="group text-left p-5 rounded-2xl border-[3px] border-slate-950 bg-amber-300 text-slate-950 shadow-[6px_6px_0px_#4f46e5] hover:shadow-[8px_8px_0px_#f43f5e] transition-all cursor-pointer flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-white border-2 border-slate-950 flex items-center justify-center text-indigo-600 shadow-[2px_2px_0px_#0f172a]">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <span className="px-2 py-0.5 rounded-md bg-rose-500 text-white border-2 border-slate-950 text-[10px] font-black uppercase -rotate-3">
                    POW! NEW
                  </span>
                </div>
                <div className="text-lg font-black tracking-tight">Comic Universe</div>
                <p className="text-xs text-slate-800 font-medium leading-relaxed">
                  Bold ink outlines, halftone pop-art paper, comic speech bubbles, and bouncy cartoon panels!
                </p>
              </div>
              <span className="text-xs font-black uppercase tracking-wide text-indigo-700 group-hover:translate-x-1 transition-transform">
                Enter Comic Mode! →
              </span>
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
