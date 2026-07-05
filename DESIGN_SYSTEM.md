# XAI – Intelligence Workspace Design System

## Design Intent

This design system defines an original visual language for a premium AI SaaS experience: calm, technical, elegant, minimal, and enterprise-grade. The foundation is built around a restrained neutral palette, precise typography, measured spacing, soft depth, and deliberate motion.

---

## 1. Color System

### Core Palette

| Token          | Usage                                             | HEX     |
| -------------- | ------------------------------------------------- | ------- |
| Primary        | Main brand surfaces, navigation, primary actions  | #0B1220 |
| Secondary      | Secondary surfaces, support UI, muted panels      | #111827 |
| Accent         | Key highlights, interactive emphasis, links, CTAs | #5B8CFF |
| Background     | App background and page canvas                    | #F6F7FB |
| Surface        | Cards, panels, elevated containers                | #FFFFFF |
| Border         | Dividers and input boundaries                     | #E7ECF3 |
| Text Primary   | High emphasis content                             | #0F172A |
| Text Secondary | Supporting content, captions                      | #5B6472 |
| Success        | Positive states                                   | #18A37F |
| Warning        | Caution states                                    | #F2A93B |
| Error          | Destructive states                                | #D64550 |

### Color Usage Guidance

- Primary: Use for core brand presence, dark navigation, dense dashboard chrome, and primary product surfaces.
- Secondary: Use for deeper supporting surfaces, hover states, and neutral containers that need distinction from the main background.
- Accent: Use sparingly for interactive emphasis, active states, key links, data highlights, and premium CTAs.
- Background: Use as the dominant page and app canvas color to keep the interface calm and spacious.
- Surface: Use for cards, modals, panels, and elevated containers that need separation from the canvas.
- Border: Use for structure, separation, and form boundaries without visual heaviness.
- Text Primary: Use for headings, labels, and primary content.
- Text Secondary: Use for metadata, helper text, muted labels, and descriptions.
- Success: Use for successful operations, completed states, and positive feedback.
- Warning: Use for cautionary states and review actions.
- Error: Use for destructive actions, failed states, and invalid input.

---

## 2. Typography

### Font Pairing

- Display / headings: Manrope
- Body / UI text: Inter

### Type Scale

| Token      | Font Size | Font Weight | Line Height |
| ---------- | --------: | ----------: | ----------: |
| Display    |      56px |         700 |        64px |
| H1         |      40px |         700 |        48px |
| H2         |      32px |         600 |        40px |
| H3         |      24px |         600 |        32px |
| H4         |      20px |         600 |        28px |
| Body Large |      18px |         400 |        28px |
| Body       |      16px |         400 |        24px |
| Small      |      14px |         400 |        20px |
| Caption    |      12px |         500 |        16px |

### Typography Rules

- Use Display for hero moments and product storytelling.
- Use H1 for page titles and top-level sections.
- Use H2 and H3 for section leadership and feature groupings.
- Use H4 for compact headings inside cards and panels.
- Use Body and Body Large for primary reading content.
- Use Small and Caption for metadata, labels, and auxiliary information.

---

## 3. Spacing System

The system uses an 8px spacing scale for consistency and rhythm.

| Token    | Value |
| -------- | ----: |
| space-0  |   0px |
| space-1  |   4px |
| space-2  |   8px |
| space-3  |  12px |
| space-4  |  16px |
| space-5  |  20px |
| space-6  |  24px |
| space-8  |  32px |
| space-10 |  40px |
| space-12 |  48px |
| space-16 |  64px |
| space-20 |  80px |
| space-24 |  96px |
| space-32 | 128px |

### Spacing Rules

- Use spacing tokens rather than arbitrary values.
- Keep vertical rhythm aligned to 8px increments.
- Use more generous space for section separation and reduced density in premium layouts.

---

## 4. Border Radius

| Token       |  Value |
| ----------- | -----: |
| radius-sm   |    8px |
| radius-md   |   12px |
| radius-lg   |   16px |
| radius-xl   |   24px |
| radius-full | 9999px |

### Radius Guidance

- Use small radius for buttons and compact controls.
- Use medium radius for cards and inputs.
- Use large radius for hero surfaces and featured panels.
- Use full radius for pills, tags, and avatar treatments.

---

## 5. Shadow System

A minimal premium shadow system should feel subtle, airy, and refined.

| Token     | Value                              |
| --------- | ---------------------------------- |
| shadow-sm | 0 1px 2px rgba(15, 23, 42, 0.04)   |
| shadow-md | 0 10px 30px rgba(15, 23, 42, 0.06) |
| shadow-lg | 0 20px 50px rgba(15, 23, 42, 0.10) |

### Shadow Guidance

- Use subtle shadows for cards and interactive surfaces.
- Avoid heavy shadows; depth should feel soft and premium.
- Keep shadows consistent and restrained to preserve calmness.

---

## 6. Motion Tokens

| Token             | Value                          |
| ----------------- | ------------------------------ |
| duration-fast     | 150ms                          |
| duration-normal   | 220ms                          |
| duration-slow     | 350ms                          |
| duration-page     | 480ms                          |
| easing-standard   | cubic-bezier(0.22, 1, 0.36, 1) |
| easing-emphasized | cubic-bezier(0.16, 1, 0.3, 1)  |
| hover-timing      | 180ms                          |
| scroll-timing     | 400ms                          |
| page-transition   | 600ms                          |

### Motion Guidance

- Use short timing for hover and micro-interactions.
- Use standard easing for smooth, polished movement.
- Use slower transitions for section reveals and page-level navigation.

---

## 7. Tailwind Theme

The Tailwind theme should include the color, spacing, radius, and shadow tokens below.

```ts
// tailwind theme tokens
export const theme = {
  colors: {
    primary: "#0B1220",
    secondary: "#111827",
    accent: "#5B8CFF",
    background: "#F6F7FB",
    surface: "#FFFFFF",
    border: "#E7ECF3",
    textPrimary: "#0F172A",
    textSecondary: "#5B6472",
    success: "#18A37F",
    warning: "#F2A93B",
    error: "#D64550",
  },
  spacing: {
    1: "4px",
    2: "8px",
    3: "12px",
    4: "16px",
    5: "20px",
    6: "24px",
    8: "32px",
    10: "40px",
    12: "48px",
    16: "64px",
    20: "80px",
    24: "96px",
  },
  radius: {
    sm: "8px",
    md: "12px",
    lg: "16px",
    xl: "24px",
    full: "9999px",
  },
  boxShadow: {
    sm: "0 1px 2px rgba(15, 23, 42, 0.04)",
    md: "0 10px 30px rgba(15, 23, 42, 0.06)",
    lg: "0 20px 50px rgba(15, 23, 42, 0.10)",
  },
};
```

---

## 8. CSS Variables

The CSS variables below are ready for use in globals.css.

```css
:root {
  --background: #f6f7fb;
  --foreground: #0f172a;
  --color-primary-token: #0b1220;
  --color-secondary-token: #111827;
  --color-accent-token: #5b8cff;
  --color-surface-token: #ffffff;
  --color-border-token: #e7ecf3;
  --color-text-primary-token: #0f172a;
  --color-text-secondary-token: #5b6472;
  --color-success-token: #18a37f;
  --color-warning-token: #f2a93b;
  --color-error-token: #d64550;
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-xl: 24px;
  --shadow-sm: 0 1px 2px rgba(15, 23, 42, 0.04);
  --shadow-md: 0 10px 30px rgba(15, 23, 42, 0.06);
  --shadow-lg: 0 20px 50px rgba(15, 23, 42, 0.1);
}
```

---

## 9. UI Guidelines

### Buttons

- Use primary buttons with the accent color for the main action.
- Use neutral buttons for secondary actions.
- Use ghost buttons for low-emphasis interactions.
- Keep height consistent at 40px for compact controls and 48px for primary CTAs.

### Cards

- Use a white surface with a soft border and subtle shadow.
- Keep corner radius consistent at medium size.
- Avoid over-ornamentation; emphasize structure and spacing.

### Inputs

- Use a light surface with a strong border and calm focus state.
- Focus state should use the accent color with a subtle halo.
- Keep labels and helper text visually restrained and legible.

### Sidebar

- Use the primary dark color for navigation density.
- Separate sections with muted borders and clear hierarchy.
- Use accent only for the active route or current selection.

### Dashboard

- Use a clean content grid with generous whitespace.
- Surface cards should feel lightweight and structured.
- Avoid clutter; focus on clarity and performance cues.

### Sections

- Use consistent vertical padding and predictable section rhythm.
- Keep content blocks visually calm and spacious.
- Strong information hierarchy should come from spacing and typography, not decoration.

### Spacing Rules

- Maintain consistent padding and gutters using the spacing scale.
- Use wider spacing between major sections than within content blocks.
- Keep touch targets comfortable and aligned.

### Container Width

- Use a max width of 1200px for standard content regions.
- Allow tighter widths for dashboard panels and editorial content.

### Grid System

- Use a 12-column grid for desktop layouts.
- Collapse to 8 or 4 columns on smaller viewports.
- Maintain consistent gutters at 24px or 32px depending on density.

---

## Visual Tone

The system should feel:

- calm through restrained contrast and neutral depth
- precise through crisp spacing and aligned typography
- premium through quiet materials and layered surfaces
- technical through structured hierarchy and modern proportions
- minimal through selective color use and controlled motion
