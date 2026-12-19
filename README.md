# KOFiA — Independent Creative Studio

A bold, playful, mobile-first single-page portfolio and agency website for **KOFiA**, built with Next.js (App Router), Tailwind CSS, and Motion.

## Visual System

### Color Palette (Flat Only)
- **Primary Black:** `#0A0A0A` — sticky header, hero, alternating service bands, FAQ frame, closing CTA, footer, and primary light-surface ink
- **Brand Blue:** `#2F5FFF` — About section, alternating service band, headline highlights, accordion toggles, hover states, and footer links
- **Pure White:** `#FFFFFF` — Selected Work and Testimonial canvases, and primary dark-surface text
- **Off-White / Cream:** `#F5F3EF` — alternating service band, testimonial foreground card, and FAQ accordion cards
- **Light Blue Tint:** `#D6E0FF` — subtle interactive hover washes and modal highlight callouts

### Typography
- **Display:** `Bricolage Grotesque` (Bold `700` / ExtraBold `800`)
- **Body:** `Plus Jakarta Sans` (Regular `400` / Medium `500` / SemiBold `600` / Bold `700`)

## Page Structure

1. **Sticky Header & Overlay Menu** — Quiet `44px` blue-fez signature mark on the left and a `MENU` toggle on the right opening a full-screen navigation overlay (`WORK`, `ABOUT`, `SERVICES`, `FAQ`, `LINKEDIN`, `INSTAGRAM`, and quick-copy email).
2. **Hero** — Oversized statement highlighting `Brand Identity`, `Web Design`, `Motion`, and `Illustration` in brand blue, followed by client wordmarks.
3. **About** — Full-bleed brand-blue solo-founder story paired with two large tabular stat callouts.
4. **Selected Work** — Discipline-filterable project grid (`All`, `Brand Identity`, `Web Design`, `Motion`, `Illustration`) with generated portfolio thumbnails and Case Study Detail modals.
5. **Services** — Four alternating full-bleed color-block bands (`#0A0A0A`, `#2F5FFF`, `#F5F3EF`, `#0A0A0A`), each with a single flat icon and inquiry shortcut.
6. **Testimonial** — Layered-paper card deck (`#F5F3EF` over peeking `#2F5FFF` and `#0A0A0A` layers) with monochrome portraits and previous/next controls.
7. **FAQ** — Smoothly expanding cream accordion cards inside a black frame with rotating brand-blue chevron icons.
8. **Closing CTA & Contact Modal** — Highlighted invitation statement, validated project inquiry modal with service scope selection, and one-click clipboard copy for `hello@kofia.studio`.
9. **Footer** — Minimal copyright line with brand-blue social and email links.

## Editing Studio Content

All editable studio details—contact email, social URLs, client marks, stats, Selected Work case studies, service descriptions, testimonials, and FAQs—live in `lib/studio-data.ts`.

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run start
```
