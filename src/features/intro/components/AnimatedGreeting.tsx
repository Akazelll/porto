"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { GREETINGS, GREETING_STEP_MS } from "../utils/greetings";
import { useIntroState } from "./IntroProvider";

export function AnimatedGreeting() {
  const { introActive, dismissIntro } = useIntroState();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!introActive) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const stepTimer = window.setInterval(() => {
      setIndex((prev) => {
        if (prev >= GREETINGS.length - 1) return prev;
        return prev + 1;
      });
    }, GREETING_STEP_MS);

    const endTimer = window.setTimeout(() => {
      dismissIntro();
    }, GREETINGS.length * GREETING_STEP_MS + 220);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismissIntro();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearInterval(stepTimer);
      window.clearTimeout(endTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [introActive, dismissIntro]);

  const word = GREETINGS[index] ?? GREETINGS[0];

  return (
    <AnimatePresence>
      {introActive && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Welcome greeting"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          style={{
            background:
              "radial-gradient(circle at 50% 48%, rgba(10, 14, 18, 0.56) 0%, rgba(10, 14, 18, 0.36) 55%, rgba(10, 14, 18, 0.24) 100%)",
          }}
          className="fixed inset-0 z-[70] flex cursor-default select-none items-center justify-center px-6 backdrop-blur-md"
        >
          <div className="relative flex min-h-[140px] items-center justify-center text-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={word}
                initial={{ opacity: 0, y: 16, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -14, scale: 1.03 }}
                transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <span
                  style={{
                    backgroundImage:
                      "linear-gradient(170deg, rgba(255,255,255,0.96) 0%, rgba(215,244,255,0.62) 48%, rgba(255,255,255,0.28) 72%, rgba(205,240,255,0.82) 100%)",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    color: "transparent",
                    WebkitTextStroke: "1.3px rgba(255, 255, 255, 0.56)",
                    filter:
                      "drop-shadow(0 16px 36px rgba(0, 0, 0, 0.55)) drop-shadow(0 1px 0 rgba(255, 255, 255, 0.45))",
                  }}
                  className="block font-display text-[clamp(3.25rem,11vw,7.5rem)] font-bold leading-tight tracking-[-0.03em]"
                >
                  {word}
                </span>

                <motion.span
                  aria-hidden
                  initial={{ backgroundPosition: "130% 0%" }}
                  animate={{ backgroundPosition: "-70% 0%" }}
                  transition={{ duration: 0.62, ease: "easeInOut" }}
                  style={{
                    backgroundImage:
                      "linear-gradient(110deg, transparent 28%, rgba(255,255,255,0.88) 50%, transparent 72%)",
                    backgroundSize: "220% 100%",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    color: "transparent",
                  }}
                  className="pointer-events-none absolute inset-0 block font-display text-[clamp(3.25rem,11vw,7.5rem)] font-bold leading-tight tracking-[-0.03em]"
                >
                  {word}
                </motion.span>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
