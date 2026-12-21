# ADR-0002 — 3D as Islands with a 2D Fallback

**Status:** Accepted

**Date:** 2026-12-21

---

## 1. Context

The guide shows the platform's architecture as an interactive 3D scene (React Three Fiber on three.js). 3D is the most attractive part of the site and also the most fragile:

- **WebGL is not always available.** Browsers disable it after GPU crashes, some corporate machines block it, and old devices lack it. On portfolio3d a missing WebGL context made the whole page blank (portfolio3d#8).
- **three.js is large** (about 150 KB of compressed JavaScript before any scene code). Loading it on every page would slow down pages that are only text.
- **Not everyone can use a 3D scene.** Screen readers cannot read a canvas, keyboard users cannot hover, and some people get motion sickness from animation.
- **Search engines** read HTML, not canvas pixels.

The 3D view must therefore be an enhancement on top of content that already works.

---

## 2. Decision

**Progressive enhancement: the 2D diagram is the page, and 3D replaces it when the browser can show it.**

| Rule           | Decision                                                                                                                                                                                                                              |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Base layer     | A **2D SVG diagram rendered at build time** from the architecture data ([ADR-0003](0003-content-accuracy.md)). It is plain HTML with links, so it works without JavaScript, without WebGL, with screen readers and for search engines |
| 3D layer       | A React island loaded with **`client:visible`**: its JavaScript is downloaded only when the scene scrolls into view, and only on pages that use it                                                                                    |
| WebGL check    | The island checks for a WebGL context **before** mounting the `<Canvas>`. Without one, it keeps the 2D diagram and loads nothing more                                                                                                 |
| Runtime errors | An **error boundary** around the canvas falls back to the 2D diagram if three.js fails after loading                                                                                                                                  |
| Reduced motion | With `prefers-reduced-motion: reduce`, the scene has no automatic rotation or animated transitions; the user can still move the camera                                                                                                |
| Interaction    | Every element that can be clicked in 3D is also a link in the 2D diagram, and the 3D scene can be used with the keyboard (focus moves between components, Enter opens the chapter)                                                    |
| Budget         | The 3D code is a separate chunk of at most **350 KB of gzip-compressed JavaScript**. Text pages load no 3D code. CI checks the budget                                                                                                 |
| Testing        | The smoke test opens the page in a headless browser **with WebGL disabled** and checks that the full content and the 2D diagram are present                                                                                           |

---

## 3. Alternatives Considered

### 3.1 Canvas only, with an error message when WebGL fails

The simplest code. But the architecture would be invisible to screen readers, search engines and users without WebGL, and an error message instead of content is the problem this ADR exists to avoid. Rejected.

### 3.2 Load the 3D scene on page load (`client:load`)

The scene appears sooner, but every visitor downloads three.js even if they never scroll to it, which hurts the first load on mobile. Rejected; `client:visible` costs a short delay only for people who reach the scene.

### 3.3 A recorded video or animated image of the 3D scene

Works everywhere, but it is not interactive, needs to be recorded again after every architecture change, and is heavier than SVG. Rejected.

### 3.4 Only a 2D diagram

Smallest and most robust. But the 3D view is a goal of the project (cloud-native-lab ADR-0015) and a way to make the architecture memorable. Kept as the base layer instead of the only layer.

---

## 4. Consequences

### Positive

- Every visitor gets the architecture and the links, even without JavaScript or WebGL.
- Text pages stay small and fast.
- The same data drives both views, so they cannot show different architectures.

### Negative

- Two renderings to build and keep consistent (SVG and 3D). Mitigation: both read the same data file, and the smoke test checks the 2D one.
- The page layout must reserve the same space for both views to avoid a visible jump when 3D replaces 2D.
- Writing an accessible, keyboard-usable 3D scene takes more work than a mouse-only one.

---

## 5. References

- cloud-native-lab-guide#4 (this decision), #5 (3D home page).
- portfolio3d#8: blank page when WebGL is unavailable.
- Astro client directives: <https://docs.astro.build/en/reference/directives-reference/#client-directives>
- MDN, `prefers-reduced-motion`: <https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion>
