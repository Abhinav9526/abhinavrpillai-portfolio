"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./style.module.scss";
import { opacity, background } from "./anim";
import Nav from "./nav";
import { cn } from "@/lib/utils";
import FunnyThemeToggle from "../theme/funny-theme-toggle";
import { Button } from "../ui/button";
import { config } from "@/data/config";
import OnlineUsers from "../realtime/online-users";
import { GitHubStarsButton } from "../ui/shadcn-io/github-stars-button";
import AceTernityLogo from "../logos/aceternity";
import { useVisualMode } from "@/contexts/visual-mode";
import { BookOpen, Monitor } from "lucide-react";

interface HeaderProps {
  loader?: boolean;
}

const Header = ({ loader }: HeaderProps) => {
  const [isActive, setIsActive] = useState<boolean>(false);
  const isHome = usePathname() === "/";
  const { visualMode, setVisualMode } = useVisualMode();
  return (
    <motion.header
      className={cn(
        styles.header,
        "transition-colors delay-100 duration-500 ease-in z-[1000]"
      )}
      style={{
        background: isActive ? "hsl(var(--background) / .8)" : "transparent",
        // backgroundImage:
        //   "linear-gradient(0deg, rgba(0, 0, 0, 0), rgb(0, 0, 0))",
      }}
      initial={{
        y: -80,
      }}
      animate={{
        y: 0,
      }}
      transition={{
        delay: loader ? 3.5 : 0, // 3.5 for loading, .5 can be added for delay
        duration: 0.8,
      }}
    >
      {/* <div
        className="absolute inset-0 "
        style={{
          mask: "linear-gradient(rgb(0, 0, 0) 0%, rgba(0, 0, 0, 0) 12.5%)",
        }}
      >
      </div> */}
      <div className={cn(styles.bar, "flex items-center justify-between w-full max-w-7xl mx-auto")}>
        <Button variant={"link"} className="p-0 h-auto hover:no-underline shrink-0 max-w-[65%] sm:max-w-none" asChild>
          <Link href="/" className="flex items-center gap-2 sm:gap-2.5" aria-label={config.author}>
            <AceTernityLogo className="h-7 w-7 sm:h-8 sm:w-8 shrink-0 text-primary" fill="currentColor" />
            <span className="text-[11px] sm:text-sm md:text-base font-semibold tracking-[0.18em] uppercase text-foreground whitespace-nowrap">
              {config.author}
            </span>
          </Link>
        </Button>

        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setVisualMode(visualMode === "comic" ? "classic" : "comic")}
            title={visualMode === "comic" ? "Switch to Classic 3D Mode" : "Switch to Comic Universe Mode"}
            className={cn(
              "flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer",
              visualMode === "comic"
                ? "bg-amber-300 text-slate-950 border-2 border-slate-950 shadow-[2px_2px_0px_#0f172a]"
                : "bg-secondary/60 text-foreground border border-border hover:border-primary/60"
            )}
          >
            {visualMode === "comic" ? (
              <>
                <Monitor className="w-3.5 h-3.5" />
                <span>Classic</span>
              </>
            ) : (
              <>
                <BookOpen className="w-3.5 h-3.5 text-amber-400" />
                <span>Comic</span>
              </>
            )}
          </button>
          <FunnyThemeToggle className="w-5 h-5 sm:w-6 sm:h-6 hidden md:flex" />
          {isHome && process.env.NEXT_PUBLIC_WS_URL && <OnlineUsers />}
          {config.githubUsername && config.githubRepo && (
            <div className="hidden sm:block">
              <GitHubStarsButton
                username={config.githubUsername}
                repo={config.githubRepo}
                className="mr-2"
              />
            </div>
          )}
          <Button
            variant={"ghost"}
            onClick={() => setIsActive(!isActive)}
            aria-label={isActive ? "Close menu" : "Open menu"}
            aria-expanded={isActive}
            className={cn(
              styles.el,
              "m-0 p-1 sm:p-2 h-8 sm:h-9 bg-transparent flex items-center justify-center"
            )}
          >
            <div className="relative hidden md:flex items-center">
              <motion.p
                variants={opacity}
                animate={!isActive ? "open" : "closed"}
              >
                Menu
              </motion.p>
              <motion.p variants={opacity} animate={isActive ? "open" : "closed"}>
                Close
              </motion.p>
            </div>
            <div
              className={`${styles.burger} ${isActive ? styles.burgerActive : ""
                }`}
            ></div>
          </Button>
        </div>
      </div>
      <motion.div
        variants={background}
        initial="initial"
        animate={isActive ? "open" : "closed"}
        onClick={() => setIsActive(false)}
        className={styles.background}
      ></motion.div>
      <AnimatePresence mode="wait">
        {isActive && <Nav setIsActive={setIsActive} />}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
