# EK Productions Portfolio

Personal portfolio website for EK Productions / Ella Kim Igagamao.

**Live:** https://toxickim24.github.io/

---

## Prerequisites

- Node.js 18 or later
- npm 9 or later

---

## Local Development

```bash
# Install dependencies
npm ci

# Start dev server (hot reload)
npm run dev

# Build for production
npm run build

# Preview the production build locally
npm run preview
```

The dev server runs at `http://localhost:5173` by default.

---

## GitHub Pages Setup

Before the first deploy, enable GitHub Pages on this repository:

1. Go to **Settings > Pages**
2. Under **Source**, select **GitHub Actions**
3. Save

After that, every push to the `main` branch triggers the deploy workflow automatically. You can also trigger it manually from **Actions > Deploy to GitHub Pages > Run workflow**.

---

## How to Replace the Logo

The header currently shows a fallback text "EK Productions" because no logo file is present.

1. Place the approved logo file at `/public/logo-placeholder.svg` (or any path you prefer)
2. If you use a different filename or path, update the `src` attribute on the `<img>` in `index.html` inside the `<header>` block (look for the `<!-- TODO: Replace ... -->` comment)

---

## How to Replace the Favicon

Replace `/public/favicon.svg` with an approved SVG favicon. The current file shows "EK" initials in a navy rounded square.

---

## How to Add a Project Screenshot

1. Put the JPEG or WebP file in `/public/images/` (e.g. `migs-nograles-screenshot.jpg`)
2. In `index.html`, find the project's `<article>` block (search for the project name)
3. Update the `src` attribute on the `<img>` to match your filename
4. Remove the `.draft-label` and annotation comment from that project's stack and contribution rows once those are confirmed

---

## How to Edit Project Content

Search `index.html` for the project name (e.g. `Migs Nograles`). Inside that `<article>`:

- Update the `<h3>` for the project title
- Update the `<p>` description
- Replace the stack `<!-- [DRAFT] -->` comment and `.draft-label` with actual stack tags
- Replace the contribution `.draft-label` with the confirmed role/deliverables paragraph
- Update the `href` on the "Visit Website" link if the URL has changed

---

## How to Add a New Project

1. In `index.html`, find the `#work` section
2. Duplicate one of the existing `<article>` blocks
3. Update all content: title, description, image src, Visit Website link
4. Add the screenshot to `/public/images/`
5. Remove draft labels once content is approved

---

## How to Edit Experience

Find the `#experience` section in `index.html`. Replace the two placeholder `<div>` entries with actual content from the approved resume:

- Update the `<h3>` with job title and company name (remove the `.draft-label` span)
- Update the date range `<span>`
- Replace the responsibilities `<p>` with the actual text
- Remove the top DRAFT notice banner once all entries are confirmed

---

## How to Add Contact Links

Find the `#contact` section in `index.html`:

1. Replace `href="#"` on the Email button with the approved `mailto:` link
2. Replace `href="#"` on the LinkedIn button with the approved LinkedIn URL
3. Remove the `.draft-label` spans from each button
4. Remove the DRAFT notice banner at the top of the section
5. Add `rel="noopener noreferrer"` and `target="_blank"` to the LinkedIn link

---

## Pre-Launch Checklist

All of these must be resolved before the site is published:

- [ ] Logo -- replace `/public/logo-placeholder.svg` with approved file
- [ ] Favicon -- replace `/public/favicon.svg` with approved mark
- [ ] Migs Nograles -- approved screenshot, confirmed stack, confirmed role/deliverables
- [ ] NICLD Law -- approved screenshot, confirmed stack, confirmed role/deliverables
- [ ] Ideal Ignite -- approved screenshot, confirmed stack, confirmed role/deliverables
- [ ] Experience -- resume entries reviewed and approved; replace both placeholder entries
- [ ] Contact -- approved email address and LinkedIn URL added; placeholder links removed
- [ ] All `.draft-label` elements and `[DRAFT]` comments removed from published HTML
- [ ] OG image (`og:image` meta tag) added with an approved social preview image

---

## File Structure

```
.github/workflows/deploy.yml   GitHub Actions deploy workflow
public/
  favicon.svg                  Site favicon (replace with approved mark)
  images/
    *-preview.svg              Hero browser frame placeholder images
    *-screenshot.jpg           Project card screenshots (add approved files here)
src/
  style.css                    Tailwind v4 CSS with design tokens
  main.js                      Vanilla JS: animations, nav, icons
index.html                     All site markup
vite.config.js                 Vite + Tailwind config
package.json                   Dependencies and scripts
DESIGN.md                      Full design system reference
CLAUDE.md                      Agent instructions
```
