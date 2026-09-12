# DESIGN.md v2 — "Dark & Bold" (supersedes DESIGN.md v1)

Basis: `PRD.md` revisi v2 (12 Sep 2026). Status: **draft, awaiting approval.**
v1 is kept in git history; its IA, functional requirements, and P0 work (component cleanup, light tokens, hero mesh/glass, bidirectional ScrollReveal, non-fork repo fetch) are the starting point — v2 pivots visual direction only.

---

## 0. Re-audit: what survives the pivot

| Existing (v1 pass) | Fate in v2 | Why |
|---|---|---|
| `ScrollReveal` bidirectional (`useInView` + explicit animate, RM-safe) | **Keep as-is** | PRD v2 §3.1 requirement unchanged. |
| `getPublicRepoCount()` (non-fork, paginated, ISR 1d, fallback 10) in `page.tsx` | **Keep as-is**, feed new StatBar instead of glass card | PRD §9 exact requirement. |
| Light tokens (Ivory/Charcoal/Apple Blue) | **Replace** | The pivot itself. |
| Hero gradient mesh (`#0071E3`-toned blobs) | **Replace** | Re-tuned cyan-on-dark ambient + **photo** as the real centerpiece. Mesh becomes supporting glow only. |
| Glass stat card in hero | **Rebuilt as full-width stat bar** below hero copy (PRD §4) | Glass utility survives but re-tuned for dark (`white/5` family). |
| `TechStackScene3D` (blue `#0071E3`/charcoal layer colors) | **Recolor** cyan-on-dark plan → §5 | Geometry/interaction logic kept. |
| `SectionHeading`, `CustomCursor`, `ContactForm`, carousel, shadcn ui | **Restyle** (token-driven, mostly automatic) | Components sound. |
| Fonts: Inter + Space Grotesk + JetBrains Mono | **Replace with Geist Sans + Geist Mono** | PRD §8 says Geist is "satu yang diimplementasikan" — **it is not**; nothing in the repo references Geist. Flagged as PRD/codebase mismatch. Plan: `npm i geist` (official, self-hosted, no Google Fonts requests → also helps Lighthouse). |
| SF-first font stack (`-apple-system` leading) | **Remove** | "SF-native" was an Apple-clean v1 idea; conflicts with Geist direction. Geist becomes the single identity. |
| Dark mode system | stays deleted | Theme is permanently dark now. |
| Pending v1-P2 scope (`/projects`, `[slug]`, server detail page, `ProjectCard`) | **Carry into v2 plan** (§7 P4) | Still mandatory (PRD v2 §2, §3.2); rebuilt pages will be dark from birth — no double work. |

Flag: **all P1/hero work is staged but never committed** (HEAD `28b7646` predates it). Commit before this plan's P1.

---

## 1. Final dark tokens + WCAG AA verification

Computed (sRGB relative luminance, ratio = (L1+0.05)/(L2+0.05)):

| Pair | Ratio | AA (4.5 normal / 3 large) |
|---|---|---|
| `#F5F7FA` on `#0A0E12` (body text on bg) | **18.0** | ✓ |
| `#8A94A6` on `#0A0E12` (secondary text) | **6.3** | ✓ |
| `#8A94A6` on `#141920` (secondary text on card) | **5.8** | ✓ |
| `#00E5FF` on `#0A0E12` (accent text/links) | **12.6** | ✓ |
| `#00E5FF` on `#141920` (accent on card) | **11.5** | ✓ |
| `#0A0E12` on `#00E5FF` (button label on accent) | **12.6** | ✓ |
| `#F5F7FA` on `#141920` (card heading) | **16.4** | ✓ |

**PRD §8 proposals pass unmodified — hexes adopted as-is.** Only added token: `--destructive: #FF453A` (5.9 on bg, AA ✓).

```css
/* globals.css :root (replaces v1 light block) */
--background:  #0a0e12;            /* near-black, cool        */
--foreground:  #f5f7fa;            /* off-white               */
--card:        #141920;            /* surfaces, navbar, panels */
--muted:       #1d242e;            /* hover fills, subtle strips */
--muted-foreground: #8a94a6;       /* secondary text           */
--primary:     #00e5ff;            /* Neon Cyan — bold usage allowed */
--primary-foreground: #0a0e12;     /* dark label ON cyan      */
--accent:      #1d242e;
--border:      rgba(255 255 255 / 0.08);
--input:       rgba(255 255 255 / 0.14);
--ring:        rgba(0 229 255 / 0.45);
--glass: rgba(255 255 255 / 0.05);  /* @utility glass: white/5 + blur(16) + white/10 border */
--ease-apple: cubic-bezier(0.22, 1, 0.36, 1);  /* kept */
```

Contrast guardrails: cyan large-text only (`text-2xl+`/600+) or UI; body-size secondary text never below `#8A94A6` on cards.

### Typography (bold scale)
- **Geist Sans**: display + body. Weights 400/500/700 (font files self-hosted).
- **Geist Mono**: eyebrows, chips, labels (400/500).
- Scale: eyebrow 12 → body 16→18 → h3 22 → **h2 40→64, weight 700** → **h1 52→88, weight 700, tracking -0.03em**. Larger + tighter than v1 — this is the "bold" lever.
- Spacing/radius/section rhythm unchanged (`py-24 sm:py-32`, `max-w-7xl px-6 lg:px-16`, `rounded-2xl`).

---

## 2. Landing sections (dark & bold)

1. **Navbar** — card `#141920/80` blur on scroll, active link cyan.
2. **Hero** — two-column on `lg+`: copy left (mono badge, giant h1, tagline, CTAs "Lihat Projects" solid-cyan / "Hubungi Saya" ghost), **personal photo right**: `next/image priority`, rounded-3xl frame, bottom edge masked into bg (`mask-image: linear-gradient`), cyan ambient glow blob behind, slight Ken-Burns-free parallax on pointer (RM: none). Mobile: photo below copy. **Stat bar** strip under hero (border-y, 3 cols → stacked on mobile): `3+`/Tahun Coding (since 2023) · `{repoCount}+`/Project (GitHub non-fork, server fetch) · `Full-Stack`/Developer focus. Big Geist numbers 48–56, cyan labels. Replaces the v1 glass card; `@utility glass` kept (retuned) for future panels.
3. **About** — second personal photo (avatar → real photo card) + bio + 4 stat tiles restyled dark.
4. **Skills & Expertise** — **numbered 01–04 list** (01 Frontend, 02 Backend, 03 Database, 04 Tools; items exactly per PRD §3): row = cyan mono index + big name + chips; hover/focus = row lifts, others dim (Creatix services-list adaptation). **TechStackScene3D stays beside it** (desktop, lazy) — recolor §5; on `lg`, hovering list row highlights matching 3D layer.
5. **Marquee CTA band** — **recommendation: INCLUDE it**, one instance only, between Featured Projects and Certificates. Concept: full-bleed cyan band, near-black text `BUILD · SHIP · ITERATE ·` repeated, `-1°` tilt, infinite CSS marquee (`translateX`, ~30s), whole band is a `Link → #contact`. RM: static, centered, no scroll. A11y: `aria-label="Hubungi saya"`, decorative repeats `aria-hidden`. One band only — a second one anywhere = "ramai", rejected.
6. **Certificates** — restyle cards/borders dark; drag behavior unchanged.
7. **Contact (Hubungi Saya)** — same structure; cyan submit button, card inputs.
8. **Footer** — restyle.

`/projects` and `/projects/[slug]`: spec from v1 §2.2–2.3 (server components, metadata, prev/next) — unchanged functionally, rendered dark from first commit, built in P4.

---

## 3. Photo treatment (hard requirement — needs assets)

- Style: cutout portrait (transparent PNG) bleeding out of a rounded frame, **or** framed photo with gradient-bottom mask + cyan rim glow. Either passes; cutout reads more Creatix.
- Delivery constraints: ≤ ~400 KB each pre-optimised, min 1200 px wide, faces cropped generous-safe for `lg` column; stored `public/images/`, served via `next/image` (AVIF/WebP auto, hero `priority`).
- **Needed from you: 2+ photos** (see Open items below). No placeholder shipping — PRD hard requirement. Until files land, P2 ships everything except photo frames.

## 4. Component inventory delta

| Component | Action |
|---|---|
| `ScrollReveal`, repo-count fetch, EmailJS form logic, carousel, cursor logic | keep |
| `HeroSection` | rebuild (photo + stat bar; mesh → supporting glow) |
| `StatBar` | new (presentational, takes count prop) |
| `MarqueeBand` | new (~30 lines, CSS keyframe + RM branch) |
| `TechStackSection` → `SkillsSection` | rebuild as 01–04 numbered list + 3D sync |
| `TechStackScene3D` | recolor + (P5) drag/isolate interactivity from v1 plan |
| globals.css | token swap, glass retune, remove SF stack, Geist wiring |
| layout.tsx | Geist fonts, trim to 3 weights total |
| Rest (Navbar/Footer/AboutPage/ProjectPage/CertificateSection/ContactForm/[id] page) | token-driven restyle, targeted tweaks (text-white overlays, borders) |

## 5. TechStackScene3D recolor (blue-on-white → cyan-on-dark)

`LAYERS`: Frontend `#00E5FF` · Backend `#33ECFF` · Database `#8A94A6` · Tools `#F5F7FA`. Fill planes: `rgba` white `0.04` (was `#6e6e73` 0.05). Edge opacity 0.7 → keep. Section strip: `bg-secondary/60` → `bg-card/40`. Mobile/reduced-motion fallback boxes already token-driven.

## 6. Motion spec

Unchanged: same `ScrollReveal` in/out logic, `--ease-apple`, durations. Additions: marquee (linear infinite, RM→static), hero pointer parallax ±6px (RM→none, desktop only), list-row hover 0.25s. Everything transform/opacity. Stat numbers: no count-up loop (that's a "seen once" toy; static bold per PRD stat-bar reference).

## 7. Priorities (v2 pass; v1 P0 work = done, being re-themed)

- **P1 — Dark foundation:** tokens, Geist swap, glass retune, recolor all existing components; 3D layer colors; cursor/toaster/navbar dark. Whole site consistent dark, zero content changes.
- **P2 — Hero photo + stat bar + About photo:** blocked partly on photo assets (rest ships without them).
- **P3 — Skills & Expertise numbered list + marquee band + certificates/contact restyle.**
- **P4 — Routing (carried-over v1-P2):** `slug` in JSON, `/projects`, server `/projects/[slug]` + metadata/OG, `ProjectCard` direct links, `not-found`, delete `[id]`. *(Run P4 before P2 if photos slip — it's a must-have with no asset dependency.)*
- **P5 — Differentiation + QA:** TechStack3D drag/click-isolate + list sync, Lighthouse ≥90 mobile (photo budget), contrast sweep, RM walkthrough, 375→1440 pass.

## 8. New risks

1. **Photos vs Lighthouse ≥90 mobile** — mitigated: ≤400 KB source, next/image, `priority` only hero, no full-screen background photos.
2. **Geist** — PRD claims implemented, it isn't; needs `geist` dep (self-hosted, no network font cost). Say so if you'd rather keep current fonts instead.
3. **Marquee** — motion-sickness + screen-reader noise; mitigated RM-static, single instance, `aria-hidden` repeats.
4. **Neon cyan "bold usage"** — overuse turns it template-noisy; rule: cyan = text/labels/borders/buttons + one band, never large filled panels.
5. **Uncommitted work** — stage list says P1/hero work was never committed; commit before P1.
6. Dark-theme `border-white/8` hairlines can vanish on low-quality phone panels — verify on-device in P5, bump to /12 if needed.

## Open items (need your answers, block P2)

1. **Hero photo file** — cutout PNG preferred; send file or drop in `public/images/` and name it.
2. **Second photo** (About section) — same.
3. Confirm Geist swap (PRD wording) — or keep Inter/Space Grotesk/JB Mono.
4. Marquee copy: `BUILD · SHIP · ITERATE` (PRD suggestion) approved, or your wording.
