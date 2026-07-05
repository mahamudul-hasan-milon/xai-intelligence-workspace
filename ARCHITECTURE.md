# XAI – Intelligence Workspace

## Production-Ready Next.js Architecture

This structure is designed for a scalable, maintainable frontend architecture using Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, GSAP, React Three Fiber, and Drei.

## Directory Tree

```text
src/
  app/
    globals.css
    layout.tsx
    page.tsx
    (routes)/
      about/
      features/
      products/
      contact/

  components/
    ui/
      button/
      card/
      badge/
      section-heading/
      container/
    sections/
      hero/
      features/
      showcase/
      testimonials/
      pricing/
      footer/
    animations/
      motion/
      gsap/
      transitions/
    three/
      scenes/
      objects/
      controls/
      lights/

  hooks/
    use-media-query/
    use-scroll-progress/
    use-prefers-reduced-motion/
    use-window-size/

  lib/
    cn/
    motion/
    three/
    analytics/

  utils/
    formatters/
    validators/
    constants/
    helpers/

  constants/
    routes.ts
    ui.ts
    animations.ts
    breakpoints.ts

  data/
    navigation.ts
    landing-page.ts
    features.ts
    testimonials.ts
    pricing.ts

  types/
    common.ts
    ui.ts
    animations.ts
    three.ts
    content.ts
```

## Folder Purposes

- app/: Next.js application entry points, route segments, global styles, and root layout.
- components/ui/: Reusable presentational UI primitives that are shared across the application.
- components/sections/: Feature-specific page sections composed from UI primitives and animations.
- components/animations/: Animation wrappers and helpers for Framer Motion, GSAP, and transition logic.
- components/three/: React Three Fiber and Drei scene components, objects, cameras, lights, and controls.
- hooks/: Custom hooks for browser state, motion preferences, viewport behavior, and reusable client-side logic.
- lib/: Shared application libraries and integration helpers, such as class-name utilities and animation helpers.
- utils/: Pure helper functions for formatting, validation, transformation, and general logic.
- constants/: Centralized static values such as routes, UI tokens, animation presets, and breakpoints.
- data/: Static content and structured content source files used to populate pages and sections.
- types/: Shared TypeScript definitions for UI, content, animation, and Three.js entities.

## Architecture Notes

- Keep presentational components in components/ui/.
- Keep page-level composition in components/sections/.
- Keep animation concerns isolated from business logic.
- Keep Three.js logic separate from regular UI components.
- Centralize shared content in data/ and constants/.
- Use types/ to avoid duplicating interfaces and types.
- Keep app/ focused on routing and global shell concerns.
