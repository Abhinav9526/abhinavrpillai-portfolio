"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export type VisualMode = "classic" | "comic";

interface VisualModeContextType {
  visualMode: VisualMode;
  setVisualMode: (mode: VisualMode) => void;
  showPicker: boolean;
  openPicker: () => void;
  closePicker: () => void;
}

const VisualModeContext = createContext<VisualModeContextType>({
  visualMode: "classic",
  setVisualMode: () => {},
  showPicker: false,
  openPicker: () => {},
  closePicker: () => {},
});

export function useVisualMode() {
  return useContext(VisualModeContext);
}

export function VisualModeProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isResume = pathname?.startsWith("/resume") ?? false;

  const [visualMode, setVisualModeState] = useState<VisualMode>("classic");
  const [showPicker, setShowPicker] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("portfolio-visual-mode") as VisualMode | null;
    if (saved === "comic" || saved === "classic") {
      setVisualModeState(saved);
      document.documentElement.setAttribute("data-visual-mode", saved);
    } else {
      document.documentElement.setAttribute("data-visual-mode", "classic");
    }

    const pickedThisSession = sessionStorage.getItem("portfolio-visual-mode-picked");
    if (!pickedThisSession && !isResume) {
      setShowPicker(true);
    }
  }, [isResume]);

  const setVisualMode = (mode: VisualMode) => {
    setVisualModeState(mode);
    localStorage.setItem("portfolio-visual-mode", mode);
    sessionStorage.setItem("portfolio-visual-mode-picked", "1");
    document.documentElement.setAttribute("data-visual-mode", mode);
    setShowPicker(false);
  };

  const openPicker = () => setShowPicker(true);
  const closePicker = () => {
    sessionStorage.setItem("portfolio-visual-mode-picked", "1");
    setShowPicker(false);
  };

  return (
    <VisualModeContext.Provider
      value={{
        visualMode,
        setVisualMode,
        showPicker,
        openPicker,
        closePicker,
      }}
    >
      {children}
    </VisualModeContext.Provider>
  );
}
