---
version: "alpha"
name: "Carmine Mills · Woven Goods, Manchester"
description: "Carmine Mills Feature Section is designed for highlighting product capabilities and value points. Key features include reusable structure, responsive behavior, and production-ready presentation. It is suitable for component libraries and responsive product interfaces."
colors:
  primary: "#B02330"
  secondary: "#E8DCC4"
  tertiary: "#B99A8F"
  neutral: "#FFFFFF"
  background: "#B02330"
  surface: "#B02330"
  text-primary: "#E8DCC4"
  text-secondary: "#B99A8F"
  accent: "#B02330"
typography:
  headline-lg:
    fontFamily: "System Font"
  body-md:
    fontFamily: "System Font"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: "24px"
  label-md:
    fontFamily: "System Font"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: "20px"
    letterSpacing: "0.35px"
rounded:
  md: "1px"
spacing:
  base: "4px"
  sm: "1px"
  md: "4px"
  lg: "8px"
  xl: "12px"
  gap: "12px"
  card-padding: "48px"
  section-padding: "48px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.neutral}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: "12px"
---

## Overview

- **Composition cues:**
  - Layout: Grid
  - Content Width: Full Bleed
  - Framing: Open
  - Grid: Strong

## Colors

The color system uses dark mode with #B02330 as the main accent and #FFFFFF as the neutral foundation.

- **Primary (#B02330):** Main accent and emphasis color.
- **Secondary (#E8DCC4):** Supporting accent for secondary emphasis.
- **Tertiary (#B99A8F):** Reserved accent for supporting contrast moments.
- **Neutral (#FFFFFF):** Neutral foundation for backgrounds, surfaces, and supporting chrome.

- **Usage:** Background: #B02330; Surface: #B02330; Text Primary: #E8DCC4; Text Secondary: #B99A8F; Accent: #B02330

- **Gradients:** bg-gradient-to-b from-[#e03848] to-[#7c1622]/40, bg-gradient-to-r from-transparent to-transparent via-white/10

## Typography

Typography relies on System Font across display, body, and utility text.

- **Headlines (`headline-lg`):** System Font.
- **Body (`body-md`):** System Font, 16px, weight 400, line-height 24px.
- **Labels (`label-md`):** System Font, 14px, weight 600, line-height 20px, letter-spacing 0.35px.

## Layout

Layout follows a grid composition with reusable spacing tokens. Preserve the grid, full bleed structural frame before changing ornament or component styling. Use 4px as the base rhythm and let larger gaps step up from that cadence instead of introducing unrelated spacing values.

Treat the page as a grid / full bleed composition, and keep that framing stable when adding or remixing sections.

- **Layout type:** Grid
- **Content width:** Full Bleed
- **Base unit:** 4px
- **Scale:** 1px, 4px, 8px, 12px, 24px, 48px
- **Section padding:** 48px
- **Card padding:** 48px
- **Gaps:** 12px, 32px

## Elevation & Depth

Depth is communicated through elevated, border contrast, and reusable shadow or blur treatments. Keep those recipes consistent across hero panels, cards, and controls so the page reads as one material system.

Surfaces should read as elevated first, with borders, shadows, and blur only reinforcing that material choice.

- **Surface style:** Elevated
- **Shadows:** rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(124, 22, 34, 0.4) 0px 10px 30px 0px

### Techniques
- **Gradient border shell:** Use a thin gradient border shell around the main card. Wrap the surface in an outer shell with 0px padding and a 0px radius. Drive the shell with radial-gradient(90% 80% at 50% 46%, rgba(0, 0, 0, 0) 55%, rgba(10, 5, 6, 0.72) 100%) so the edge reads like premium depth instead of a flat stroke. Keep the actual stroke understated so the gradient shell remains the hero edge treatment. Inset the real content surface inside the wrapper with a slightly smaller radius so the gradient only appears as a hairline frame.

## Shapes

Shapes rely on a tight radius system anchored by 1px and scaled across cards, buttons, and supporting surfaces. Icon geometry should stay compatible with that soft-to-controlled silhouette.

Use the radius family intentionally: larger surfaces can open up, but controls and badges should stay within the same rounded DNA instead of inventing sharper or pill-only exceptions.

- **Corner radii:** 1px, 2px
- **Icon treatment:** Linear
- **Icon sets:** Solar

## Components

Anchor interactions to the detected button styles.

### Buttons
- **Primary:** background #B02330, text #FFFFFF, radius 1px, padding 12px, border 0px solid rgb(229, 231, 235).

### Iconography
- **Treatment:** Linear.
- **Sets:** Solar.

## Do's and Don'ts

Use these constraints to keep future generations aligned with the current system instead of drifting into adjacent styles.

### Do
- Do use the primary palette as the main accent for emphasis and action states.
- Do keep spacing aligned to the detected 4px rhythm.
- Do reuse the Elevated surface treatment consistently across cards and controls.
- Do keep corner radii within the detected 1px, 2px family.

### Don't
- Don't introduce extra accent colors outside the core palette roles unless the page needs a new semantic state.
- Don't mix unrelated shadow or blur recipes that break the current depth system.
- Don't exceed the detected moderate motion intensity without a deliberate reason.

## Motion

Motion feels controlled and interface-led across text, layout, and section transitions. Timing clusters around 300ms and 150ms. Easing favors ease and cubic-bezier(0.4. Hover behavior focuses on text changes.

**Motion Level:** moderate

**Durations:** 300ms, 150ms, 700ms

**Easings:** ease, cubic-bezier(0.4, 0, 0.2, 1)

**Hover Patterns:** text

## WebGL

Reconstruct the graphics as a full-bleed background field using webgl, renderer, alpha, antialias, dpr clamp. The effect should read as technical, meditative, and atmospheric: dot-matrix particle field with monochrome contrast and sparse spacing. Build it from dot particles + soft depth fade so the effect reads clearly. Animate it as slow breathing pulse. Interaction can react to the pointer, but only as a subtle drift. Preserve reduced motion + dom fallback.

**Id:** webgl

**Label:** WebGL

**Stack:** ThreeJS, WebGL

**Insights:**
  - **Scene:**
    - **Value:** Full-bleed background field
  - **Effect:**
    - **Value:** Dot-matrix particle field
  - **Primitives:**
    - **Value:** Dot particles + soft depth fade
  - **Motion:**
    - **Value:** Slow breathing pulse
  - **Interaction:**
    - **Value:** Pointer-reactive drift
  - **Render:**
    - **Value:** WebGL, Renderer, alpha, antialias, DPR clamp

**Techniques:** Dot matrix, Breathing pulse, Pointer parallax, Noise fields, DOM fallback

**Code Evidence:**
  - **HTML reference:**
    - **Language:** html
    - **Snippet:**
      ```html
      <!-- Stage / Background -->
      <div class="fixed inset-0 overflow-hidden z-0">
          <canvas id="cloth" class="absolute inset-0 w-full h-full block pointer-events-none"></canvas>
          <div class="absolute inset-0 pointer-events-none" style="background: radial-gradient(90% 80% at 50% 46%, transparent 55%, rgba(10,5,6,.72) 100%);"></div>
      </div>
      ```
  - **JS reference:**
    - **Language:** js
    - **Snippet:**
      ```
      // --- GSAP Animation ---
      document.addEventListener("DOMContentLoaded", () => {
          gsap.to(".reveal-item", {
              y: 0,
              opacity: 1,
              duration: 1.2,
              stagger: 0.1,
              ease: "power3.out",
      …
      ```
  - **Scene setup:**
    - **Language:** js
    - **Snippet:**
      ```
      delay: 0.2
          });
      });

      // --- Three.js Cloth Simulation ---
      (() => {
          const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
          const canvas = document.getElementById('cloth');
      …
      ```

## ThreeJS

Reconstruct the Three.js layer as a full-bleed background field with layered spatial depth that feels technical. Use alpha, antialias, dpr clamp renderer settings, perspective, ~42deg fov, plane geometry, pbr surface mix materials, and ambient + directional lighting. Motion should read as timeline-led reveals, with reduced motion + non-3d fallback.

**Id:** threejs

**Label:** ThreeJS

**Stack:** ThreeJS, WebGL

**Insights:**
  - **Scene:**
    - **Value:** Full-bleed background field with layered spatial depth
  - **Render:**
    - **Value:** alpha, antialias, DPR clamp
  - **Camera:**
    - **Value:** Perspective, ~42deg FOV
  - **Lighting:**
    - **Value:** ambient + directional
  - **Materials:**
    - **Value:** PBR surface mix
  - **Geometry:**
    - **Value:** plane
  - **Motion:**
    - **Value:** Timeline-led reveals

**Techniques:** Timeline beats, alpha, antialias, DPR clamp, Reduced motion + non-3D fallback

**Code Evidence:**
  - **HTML reference:**
    - **Language:** html
    - **Snippet:**
      ```html
      <!-- Stage / Background -->
      <div class="fixed inset-0 overflow-hidden z-0">
          <canvas id="cloth" class="absolute inset-0 w-full h-full block pointer-events-none"></canvas>
          <div class="absolute inset-0 pointer-events-none" style="background: radial-gradient(90% 80% at 50% 46%, transparent 55%, rgba(10,5,6,.72) 100%);"></div>
      </div>
      ```
  - **JS reference:**
    - **Language:** js
    - **Snippet:**
      ```
      // --- GSAP Animation ---
      document.addEventListener("DOMContentLoaded", () => {
          gsap.to(".reveal-item", {
              y: 0,
              opacity: 1,
              duration: 1.2,
              stagger: 0.1,
              ease: "power3.out",
      …
      ```
  - **Scene setup:**
    - **Language:** js
    - **Snippet:**
      ```
      delay: 0.2
          });
      });

      // --- Three.js Cloth Simulation ---
      (() => {
          const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
          const canvas = document.getElementById('cloth');
      …
      ```
