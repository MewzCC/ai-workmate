# Inspira UI components

The components are installed from the official Inspira UI registry using its
manual source-install method. The two base components use v1 (Tailwind CSS 3):

- https://v1.inspira-ui.com/r/border-beam.json
- https://v1.inspira-ui.com/r/card-spotlight.json
- Installation guide: https://v1.inspira-ui.com/getting-started/installation

The additional `text-highlight`, `typewriter-text`, `world-map`, `light-speed`, `liquid-glass`, `infinite-grid`, `design-testimonials` and `smooth-cursor`
components come from the current `https://inspira-ui.com/r/<name>.json` registry.
`registry-manifest.json` records all source URLs and **upstream** SHA-256 checksums;
the upstream MIT license is included in `LICENSE`.

Compatibility changes to upstream files:

- `SmoothCursor.vue`: retain the Motion-V springs, velocity-driven rotation and
  scale. Add explicit Vue imports and use browser events/a single idle timer in
  place of VueUse. Scope cursor hiding to the active day homepage, initialize at
  the first pointer position, and clean up listeners, frames, timers and springs.
  The React bridge mounts it only for a fine mouse pointer without reduced motion.
  Form fields, keyboard navigation, touch, blur and night mode keep the system
  cursor. `DefaultCursor.vue` uses the current day-brand colors and a thin outline.

- `DesignTestimonials.vue`: explicitly import `useTemplateRef`, add translated
  button labels and semantic styling hooks, and segment Chinese quotes into short
  groups with punctuation kept attached, so animated text wraps on narrow screens.
  Keep the official Motion-V index, quote, progress and ticker animations. The
  `paused` prop stops autoplay and the ambient ticker offscreen, while hidden,
  on keyboard focus, or under user control. Pointer hover keeps the requested
  automatic loop running; manual navigation restarts a full reading interval.
  Reduced motion uses a static React view.
  The two datasets contain current OA feature copy and explicitly labelled
  illustrative feedback, not fabricated customer testimonials.

- `infinite-grid/`: keep the official OGL grid, raycasting, GSAP dragging and
  infinite wrapping. Remove the example click alert; clicks open the React detail
  dialog. Use brand colors in textures and preserve screenshot aspect ratios.
  Cap pixel ratio, guard async initialization after disposal, pause while hidden
  or viewing details, stop scoped tweens, and release the WebGL context on exit.
  Postprocessing is disabled to keep actual OA screenshots clear. The static
  card view handles reduced motion, keyboard navigation and unavailable WebGL.
  Assets and provenance are documented in `showcase/assets/README.md`.

- `LiquidGlass.vue`: explicitly import Vue `reactive` for Vite without Nuxt
  auto-imports. The official RGB displacement filter and ResizeObserver are used.
  The header mounts it as a decorative backdrop; React keeps ownership of all
  navigation controls so menus remain unclipped and keyboard accessible.

- `TypewriterText.vue`: add the index signature required by the installed Motion-V
  variant type. Keep the final character and cursor together to prevent an orphan
  cursor on a new line; reserve cursor space in the React shell. The typing/deletion
  logic and timer cleanup remain upstream code.
- `WorldMap.vue`: explicitly import Vue `computed`, replace `NuxtImg` with `img`,
  correct the SVG `viewBox` attribute, and use the Tailwind 3 aspect-ratio syntax.
  Pins use the map's own Mercator projection so Shanghai aligns with the map.
  Routes use distance-scaled perpendicular lift without a minimum arc height:
  short hops stay shallow, and long routes arch higher. Keep the original purple line gradient,
  circular pins and pulse treatment; no flight heads, tails or new pin colors.
  An `animated` prop switches to static paths and removes SMIL pulses while paused,
  offscreen or in reduced-motion mode.
- `LightSpeed.vue`: explicitly import Vue hooks and dispose the engine on unmount,
  including the asynchronous asset-loading case. Missing WebGL leaves the brand
  overlay visible, and never blocks the mode switch.
- `LightSpeedApp.ts`: clean up animation frames, event listeners, geometry,
  materials, composer and renderer. Cap pixel ratio at 1.5 and use the current
  Three.js `Timer` API. The upstream scene, shaders and distortion logic are used.

`InspiraCardSpotlight.tsx` and `InspiraBorderBeam.tsx` mount the real Vue components
from React. The card uses a React portal for translated content, so language changes
do not remount Vue or discard its state. Both bridges unmount Vue when removed.
`src/lib/utils.ts` supplies the `clsx` / `tailwind-merge` utility expected by v1.

App-specific colors, layout, pause and reduced-motion rules live in
`home/noir-marketing.css` and `home/mode-transition.css`. Maps load on approach;
the Three.js effect loads separately when preparing/changing modes. The 1.4-second
mode transition supports Escape/skip and never runs in reduced-motion mode.
LightSpeed is reserved for entering night mode. Returning to day uses a separate
CSS daybreak scene in the homepage's yellow/cobalt palette and mounts no WebGL
scene. Both directions use the upright outlined `w.` brand component.

The map shows an illustrative collaboration vision from Shanghai, China. It is
not evidence of actual deployments or customer locations. Text and map captions
come from the app's Chinese/English translation resources.

The hero lamp and SVG connection diagram remain custom components, not native
Inspira UI components.
