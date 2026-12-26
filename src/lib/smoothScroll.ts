import { animate } from "framer-motion";

const APPLE_EASE = [0.22, 1, 0.36, 1] as const;

export function startSmoothScrollToTop(onDone?: () => void): () => void {
  const startY = window.scrollY;
  if (startY <= 0) return () => {};

  const duration = Math.min(1.05, Math.max(0.45, startY / 2800));
  let controls: ReturnType<typeof animate> | null = null;

  const stop = () => {
    controls?.stop();
    controls = null;
    cleanup();
  };

  const cleanup = () => {
    window.removeEventListener("wheel", stop);
    window.removeEventListener("touchstart", stop);
    window.removeEventListener("keydown", stop);
    onDone?.();
  };

  window.addEventListener("wheel", stop, { passive: true, once: true });
  window.addEventListener("touchstart", stop, { passive: true, once: true });
  window.addEventListener("keydown", stop, { passive: true, once: true });

  controls = animate(startY, 0, {
    duration,
    ease: APPLE_EASE,
    onUpdate: (latest) => window.scrollTo(0, latest),
    onComplete: cleanup,
  });

  return stop;
}
