# EK Productions — Design System

## Character

Confident and precise. A technical professional whose work speaks through craft, not decoration. The visual language is clean, structured, and purposeful — no gradients for decoration, no shadows for drama. Every design decision should feel considered, not assembled.

---

## Color Tokens

| Token | Value | Usage | Contrast |
|---|---|---|---|
| `--color-navy` | `#0A1628` | Page background — deep navy, cool temperature | — |
| `--color-surface` | `#0F1D35` | Card and section surface | — |
| `--color-raised` | `#182C48` | Elevated cards, hover states | — |
| `--color-teal` | `#00C2D1` | Accent — CTA and key highlights ONLY | `#0A1628` on teal = **8.3:1** (WCAG AAA) |
| `--color-ink` | `#EEF2F7` | Primary text | On `--color-navy` = **18:1** (WCAG AAA) |
| `--color-muted` | `#7A9AB5` | Secondary text | On `--color-navy` = **6.1:1** (WCAG AA) |
| `--color-danger` | `#EF4444` | Error / destructive states | Hue ~0° vs teal ~182° = 182° apart |
| `--color-border` | `rgba(255,255,255,0.08)` | Subtle dividers and borders | — |

### Color rules
- Teal is used sparingly: primary CTA backgrounds, active nav indicators, icon fills, and eyebrow labels only.
- Never use teal for body text. Never put white text on teal (use `--color-navy` instead — 8.3:1 contrast).
- Background progression (depth): navy → surface → raised. Never invert this hierarchy.

---

## Typography

### Typefaces
- **Display:** "Plus Jakarta Sans" — Google Fonts, weights 500 / 700 / 800
- **Body:** "Inter" — Google Fonts, weights 400 / 500

### Scale

| Role | Size | Weight | Font | Line height |
|---|---|---|---|---|
| Hero H1 (desktop) | 5–6rem (clamp) | 800 | Display | 1.0 |
| Hero sub-line | 2.6rem (clamp) | 700 | Display | 1.2 |
| Section H2 | 2rem | 700 | Display | 1.25 |
| Card title H3 | 1.1–1.25rem | 600 | Display | 1.4 |
| Body | 1rem | 400 | Body | 1.625 |
| Small / caption | 0.875rem | 400 | Body | 1.5 |
| Label / eyebrow | 0.75rem | 600 | Body | — |

### Rules
- One H1 per page. The H1 belongs to the hero section.
- Heading hierarchy must be strictly sequential (H1 → H2 → H3).
- Eyebrow labels use uppercase + wide letter-spacing + teal color. They are `<p>` elements, not headings.

---

## Spacing

Base unit: **4px**

| Step | Value | Usage |
|---|---|---|
| 1 | 4px | Tight inner gaps (icon to label) |
| 2 | 8px | Between list items |
| 3 | 12px | Small padding |
| 4 | 16px | Standard inner padding |
| 6 | 24px | Card padding |
| 10 | 40px | Between related groups |
| 16 | 64px | Between sections (mobile) |
| 24 | 96px | Section padding (py-24) |
| 32 | 128px | Hero section breathing room |

Principle: **tight inside groups, generous between sections**.

---

## Shape

| Token | Value | Usage |
|---|---|---|
| `--radius-sm` | 4px | Badges, pills, small chips |
| `--radius-md` | 8px | Buttons, input fields, small cards |
| `--radius-lg` | 16px | Project cards, browser frames |
| `--radius-xl` | 24px | Large modal-like surfaces |

### Surface language
- Sections alternate: `navy` → `surface` → `navy` → `surface`
- Cards sit on their section background, elevated by one step (surface → raised)
- No decorative box-shadows except on the browser-frame stack in the hero (depth illusion only)

---

## Motion

### Principles
- Motion clarifies hierarchy and progression — it does not entertain.
- Every animation must respect `prefers-reduced-motion: reduce`.

### Specifications

| Animation | Duration | Easing | Trigger |
|---|---|---|---|
| Hero entrance | 600ms | cubic-bezier(0.25, 0, 0, 1) | DOMContentLoaded |
| Hero stagger interval | 120ms | — | Per element |
| Scroll reveal | 500ms | cubic-bezier(0.25, 0, 0, 1) | 20% in-view |

### Reduced motion
When `prefers-reduced-motion: reduce` matches:
- Skip all `animate()` calls
- Set `opacity: 1` and `transform: none` directly on all `[data-animate]` elements
- CSS: reset all 3D transforms on `.browser-frame` to `none`, set `perspective: none`
- CSS: set `scroll-behavior: auto` on `html`

---

## Browser Frame (Hero decoration)

The hero right column shows three stacked browser chrome mockups to suggest a portfolio of real work without requiring approved screenshots at launch.

### 3D scene setup
```
.hero-scene     perspective: 1200px
.frame-front    rotateX(2deg) rotateY(-6deg)              z-index 3
.frame-mid      rotateX(2deg) rotateY(-6deg) translateZ(-40px)  z-index 2, opacity 0.8
.frame-back     rotateX(2deg) rotateY(-6deg) translateZ(-80px)  z-index 1, opacity 0.55
```

### Responsive
- Under `lg` (1024px): perspective removed, only front frame shown (flat), mid and back hidden.
- Reduced motion: same as under `lg` — all 3D transforms removed.

---

## Draft / Review Annotations

`.draft-label` — yellow background (`#FBBF24`), dark text (`#1C1917`), `font-size: 0.75rem`, `font-weight: 600`, `px-2 py-0.5`, `border-radius: --radius-sm`.

Use `.draft-label` on any content element that is a placeholder pending approval. Remove the label (and the surrounding annotation comment) when the content is confirmed and approved for production.

---

## Accessibility

- Minimum contrast for interactive text: **4.5:1** (WCAG AA)
- Focus indicators: browser default (do not remove outline without replacing)
- Skip link: visually hidden until focused; must be first element in `<body>`
- All icons used for meaning: include `aria-label` or `aria-hidden="true"` with adjacent visible label
- One H1 per page; heading levels never skip
- All external links: `target="_blank" rel="noopener noreferrer"`
- Project images: `loading="lazy"` with descriptive `alt` text

---

## Content Rules

- Do not invent project roles, tools, integrations, clients, dates, metrics, results, or testimonials.
- All `[DRAFT]` and `[TODO]` annotations must be resolved or removed before the site is published.
- Keep résumé content, home address, private contact details, and unapproved client materials out of the repository.
