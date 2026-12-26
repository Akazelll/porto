"use client";

import * as React from "react";
import type { GlassAppearance, GlassEngine, GlassMaterial } from "./apple-tahoe-liquid-glass-button";

let cachedEngine: GlassEngine | null = null;
let cachedUA: string | null = null;

/** Routes iOS WebKit and Gecko to the pure GPU optical layer while enabling SVG refraction on Chromium engines. */
export function detectGlassEngine(): GlassEngine {
  if (typeof navigator === "undefined") return "webkit";
  const ua = navigator.userAgent;
  if (cachedEngine && cachedUA === ua) return cachedEngine;
  cachedUA = ua;
  if (/Firefox\//.test(ua)) {
    cachedEngine = "gecko";
    return cachedEngine;
  }
  if (/iPhone|iPad|iPod/.test(ua)) {
    cachedEngine = "webkit";
    return cachedEngine;
  }
  const brands = (
    navigator as Navigator & { userAgentData?: { brands?: { brand: string }[] } }
  ).userAgentData?.brands;
  if (brands && brands.length) {
    const chromium = brands.some((b) =>
      /Chromium|Google Chrome|Microsoft Edge|Opera|Brave|Vivaldi|Samsung/i.test(b.brand)
    );
    cachedEngine = chromium ? "chromium" : "webkit";
    return cachedEngine;
  }
  const chromium =
    /(Chrome|Chromium|Edg|OPR|SamsungBrowser)\/\d+/.test(ua) && !/Firefox\//.test(ua);
  cachedEngine = chromium ? "chromium" : "webkit";
  return cachedEngine;
}

export function resolveGlassBackdrop(opts: {
  refracting: boolean;
  activeFilterId?: string;
  blur: number;
  engine: GlassEngine;
  material: GlassMaterial;
  dark: boolean;
  fallbackBlur: number;
  saturation: number;
  brightness: number;
}): string {
  const { refracting, activeFilterId, blur, engine, material, dark, fallbackBlur, saturation, brightness } = opts;
  if (refracting && activeFilterId) {
    return `url(#${activeFilterId})${blur > 0 ? ` blur(${blur}px)` : ""}`;
  }
  const isRegular = material === "regular";
  const baseBlur = isRegular ? Math.max(fallbackBlur, 11) : Math.min(fallbackBlur, 8);
  const clampedBlur = engine === "webkit" ? Math.min(baseBlur, 22) : baseBlur;
  const sat = isRegular
    ? Math.max(saturation, dark ? 1.95 : 1.85)
    : Math.max(saturation, 2.05);
  const bright = dark ? (isRegular ? 0.72 : 0.9) : Math.max(brightness, 1.05);
  const contrast = isRegular ? (dark ? 1.08 : 1.04) : 1.04;
  return `blur(${clampedBlur}px) saturate(${sat}) brightness(${bright}) contrast(${contrast})`;
}

export function LiquidGlassOpticalLayers({
  refracting,
  resizing,
  hasOverlay,
  material,
  appearance,
  tintRGB,
  fillOpacity,
}: {
  refracting: boolean;
  resizing: boolean;
  hasOverlay: boolean;
  material: GlassMaterial;
  appearance: GlassAppearance;
  tintRGB?: [number, number, number];
  fillOpacity?: number;
}) {
  const useGpuOptical = !refracting || resizing || !hasOverlay;
  const tintStyle = tintRGB
    ? ({
        "--lg-tint-bg": `rgb(${tintRGB.map((c) => Math.round(c * 255)).join(" ")} / ${fillOpacity ?? 0.28})`,
      } as React.CSSProperties)
    : undefined;

  if (useGpuOptical) {
    return (
      <>
        <span
          aria-hidden
          className="lg-optical-layer lg-optical-body"
          data-optical-appearance={appearance}
          data-optical-material={material}
          style={tintStyle}
        />
        <span
          aria-hidden
          className="lg-optical-layer lg-optical-caustic"
          data-optical-appearance={appearance}
          data-optical-state="optical"
        />
        <span
          aria-hidden
          className="lg-optical-layer lg-optical-rim"
          data-optical-appearance={appearance}
        />
      </>
    );
  }

  return (
    <span
      aria-hidden
      className="lg-optical-layer lg-optical-caustic"
      data-optical-appearance={appearance}
      data-optical-state="refract"
    />
  );
}
