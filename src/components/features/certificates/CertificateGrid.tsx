"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import type { Certificate } from "@/lib/data";
import ScrollReveal from "@/components/shared/ScrollReveal";
import { InteractiveCard } from "@/components/shared/motion/InteractiveCard";

export function CertificateGrid({ certificates }: { certificates: Certificate[] }) {
  const [selected, setSelected] = useState<Certificate | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!selected) return;
    closeBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelected(null);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

  const closeLightbox = () => {
    setSelected(null);
    triggerRef.current?.focus();
  };

  return (
    <>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {certificates.map((cert, i) => (
          <ScrollReveal key={cert.id} variant="scale" delay={i * 0.04}>
            <InteractiveCard maxTilt={4.5} className="h-full rounded-2xl">
              <button
                type="button"
                data-cursor="PREVIEW"
                onClick={(e) => {
                  triggerRef.current = e.currentTarget;
                  setSelected(cert);
                }}
                aria-label={`Preview ${cert.title} certificate`}
                className="glass-card group block h-full w-full cursor-pointer overflow-hidden rounded-2xl text-left transition-colors duration-300 hover:!border-primary/40 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.26),0_14px_36px_-10px_rgba(0,0,0,0.55)] focus-visible:border-primary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 motion-reduce:transition-none"
              >
                <div className="relative aspect-video overflow-hidden">
                  <Image
                    src={cert.image}
                    alt={cert.title}
                    fill
                    priority={i < 3}
                    sizes="(max-width: 640px) 90vw, (max-width: 1280px) 45vw, 31vw"
                    className="object-cover transition duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </div>
                <div className="p-5">
                  <h2 className="font-display text-base font-semibold leading-snug tracking-tight text-foreground transition-colors duration-200 group-hover:text-primary motion-reduce:transition-none">
                    {cert.title}
                  </h2>
                  <p className="mt-1.5 font-mono text-xs text-muted-foreground">
                    {cert.issuer}
                  </p>
                </div>
              </button>
            </InteractiveCard>
          </ScrollReveal>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-lightbox-title"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-8"
          >
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl"
            >
              <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4">
                <div className="min-w-0">
                  <h2
                    id="cert-lightbox-title"
                    className="truncate font-display text-base font-semibold text-foreground sm:text-lg"
                  >
                    {selected.title}
                  </h2>
                  <p className="font-mono text-xs text-muted-foreground">
                    {selected.issuer}
                  </p>
                </div>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close preview"
                  className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/10 text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary motion-reduce:transition-none"
                >
                  <X className="h-5 w-5" aria-hidden />
                </button>
              </div>
              <div className="flex items-center justify-center overflow-auto bg-black/40 p-3 sm:p-6">
                <Image
                  src={selected.image}
                  alt={selected.title}
                  width={1200}
                  height={800}
                  priority
                  sizes="(max-width: 1024px) 92vw, 896px"
                  className="h-auto max-h-[72vh] w-auto max-w-full rounded-lg object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
