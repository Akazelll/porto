"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Certificate } from "@/lib/data";

interface CertificateLightboxProps {
  certificates: Certificate[];
  selectedIndex: number | null;
  reduceMotion: boolean;
  onClose: () => void;
  onSelectIndex: (nextIndex: number) => void;
}

export function CertificateLightbox({
  certificates,
  selectedIndex,
  reduceMotion,
  onClose,
  onSelectIndex,
}: CertificateLightboxProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const total = certificates.length;
  const selected = selectedIndex !== null ? certificates[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    closeBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        onSelectIndex((selectedIndex + 1) % total);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        onSelectIndex((selectedIndex - 1 + total) % total);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIndex, total, onClose, onSelectIndex]);

  const counterLabel =
    selectedIndex !== null
      ? `${String(selectedIndex + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`
      : "";

  return (
    <AnimatePresence>
      {selected && selectedIndex !== null && (
        <motion.div
          key="cert-lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-lightbox-title"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-8"
        >
          <motion.div
            layoutId={reduceMotion ? undefined : `bento-cert-${selected.id}`}
            transition={
              reduceMotion
                ? { duration: 0 }
                : { type: "spring", stiffness: 320, damping: 32 }
            }
            onClick={(e) => e.stopPropagation()}
            className="glass-card relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl !border-white/20 !bg-[#0d1218]/95 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4">
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-wider text-primary">
                  {counterLabel} · {selected.issuer}
                </p>
                <h2
                  id="gallery-lightbox-title"
                  className="mt-0.5 truncate font-display text-base font-semibold text-foreground sm:text-lg"
                >
                  {selected.title}
                </h2>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close certificate preview"
                className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/85 transition-colors hover:border-primary/50 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary motion-reduce:transition-none"
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>

            <div className="relative flex min-h-[260px] flex-1 items-center justify-center overflow-auto bg-black/45 p-3 sm:p-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selected.id}
                  initial={reduceMotion ? false : { opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduceMotion ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.16 }}
                  className="flex items-center justify-center"
                >
                  <Image
                    src={selected.image}
                    alt={selected.title}
                    width={1200}
                    height={800}
                    priority
                    sizes="(max-width: 1024px) 92vw, 896px"
                    className="h-auto max-h-[65vh] w-auto max-w-full rounded-lg object-contain"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex items-center justify-between border-t border-white/10 px-5 py-3">
              <button
                type="button"
                onClick={() => onSelectIndex((selectedIndex - 1 + total) % total)}
                aria-label="Previous certificate"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 font-mono text-xs text-foreground transition-colors hover:border-primary/50 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary motion-reduce:transition-none"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden />
                Prev
              </button>
              <span className="font-mono text-xs text-muted-foreground">
                Use arrow keys or Esc
              </span>
              <button
                type="button"
                onClick={() => onSelectIndex((selectedIndex + 1) % total)}
                aria-label="Next certificate"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 font-mono text-xs text-foreground transition-colors hover:border-primary/50 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary motion-reduce:transition-none"
              >
                Next
                <ChevronRight className="h-4 w-4" aria-hidden />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
