"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import { useFinePointer } from "@/components/shared/motion/useFinePointer";
import styles from "./CustomCursor.module.css";

type CursorVariant = "idle" | "hover" | "pill" | "suppressed";

const INTERACTIVE_SELECTOR =
  "a, button, [role='button'], summary, label, [data-cursor]";
const INPUT_SELECTOR = "input, textarea, select, [contenteditable='true']";

function resolveCursorState(raw: EventTarget | null) {
  const el = raw instanceof Element ? raw : null;
  if (!el) {
    return { variant: "idle" as CursorVariant, label: "", darkSurface: false };
  }

  const darkSurface = !!el.closest("[data-adaptive-surface]");
  if (el.closest(INPUT_SELECTOR)) {
    return { variant: "suppressed" as CursorVariant, label: "", darkSurface };
  }

  const target = el.closest<HTMLElement>(INTERACTIVE_SELECTOR);
  if (!target) {
    return { variant: "idle" as CursorVariant, label: "", darkSurface };
  }

  const customLabel = target.getAttribute("data-cursor")?.trim();
  if (customLabel) {
    return { variant: "pill" as CursorVariant, label: customLabel, darkSurface };
  }

  if (target instanceof HTMLAnchorElement && target.target === "_blank") {
    return { variant: "pill" as CursorVariant, label: "OPEN", darkSurface };
  }

  return { variant: "hover" as CursorVariant, label: "", darkSurface };
}

export function CustomCursor() {
  const layerRef = useRef<HTMLDivElement>(null);
  const dotPosRef = useRef<HTMLDivElement>(null);
  const dotCoreRef = useRef<HTMLDivElement>(null);
  const haloPosRef = useRef<HTMLDivElement>(null);
  const haloBodyRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  const finePointer = useFinePointer();
  const reducedMotion = useReducedMotion();
  const enabled = finePointer && reducedMotion === false;

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add("custom-cursor");

    let mx = 0;
    let my = 0;
    let rx = 0;
    let ry = 0;
    let visible = false;
    let scrollQueued = false;

    const setPressed = (pressed: boolean) => {
      dotCoreRef.current?.classList.toggle(styles.dotPressed, pressed);
      haloBodyRef.current?.classList.toggle(styles.haloPressed, pressed);
    };

    const applyState = (rawTarget: EventTarget | null) => {
      const { variant, label, darkSurface } = resolveCursorState(rawTarget);
      layerRef.current?.classList.toggle(styles.layerDark, darkSurface);
      dotCoreRef.current?.classList.toggle(
        styles.dotHidden,
        variant === "pill" || variant === "suppressed"
      );
      haloBodyRef.current?.classList.toggle(styles.haloHover, variant === "hover");
      haloBodyRef.current?.classList.toggle(styles.haloPill, variant === "pill");
      haloBodyRef.current?.classList.toggle(
        styles.haloSuppressed,
        variant === "suppressed"
      );

      if (label && labelRef.current && labelRef.current.textContent !== label) {
        labelRef.current.textContent = label;
      }
    };

    const hideCursor = () => {
      if (!visible) return;
      visible = false;
      layerRef.current?.classList.remove(styles.layerVisible);
      setPressed(false);
    };

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;

      if (!visible) {
        visible = true;
        rx = mx;
        ry = my;
        layerRef.current?.classList.add(styles.layerVisible);
        if (haloPosRef.current) {
          haloPosRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
        }
      }

      if (dotPosRef.current) {
        dotPosRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      }
      applyState(e.target);
    };

    const onPointerDown = () => setPressed(true);
    const onPointerUp = () => setPressed(false);

    const onScroll = () => {
      if (!visible || scrollQueued) return;
      scrollQueued = true;
      requestAnimationFrame(() => {
        scrollQueued = false;
        if (visible) applyState(document.elementFromPoint(mx, my));
      });
    };

    let raf = 0;
    const loop = () => {
      if (visible && haloPosRef.current) {
        const dx = mx - rx;
        const dy = my - ry;
        if (Math.abs(dx) > 0.05 || Math.abs(dy) > 0.05) {
          rx += dx * 0.18;
          ry += dy * 0.18;
          haloPosRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
        } else if (rx !== mx || ry !== my) {
          rx = mx;
          ry = my;
          haloPosRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
        }
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("pointercancel", onPointerUp, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mouseleave", hideCursor);
    window.addEventListener("blur", hideCursor);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseleave", hideCursor);
      window.removeEventListener("blur", hideCursor);
      document.documentElement.classList.remove("custom-cursor");
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div ref={layerRef} aria-hidden className={styles.layer}>
      <div ref={haloPosRef} className={styles.halo}>
        <div ref={haloBodyRef} className={styles.haloBody}>
          <span ref={labelRef} className={styles.pillLabel} />
        </div>
      </div>
      <div ref={dotPosRef} className={styles.dot}>
        <div ref={dotCoreRef} className={styles.dotCore} />
      </div>
    </div>
  );
}
