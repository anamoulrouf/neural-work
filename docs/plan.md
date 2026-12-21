# Neural Work — Redesign & Brand Plan (v3, final)

> **Superseded in part.** This is the original plan for the first (light, editorial) version. The site has since moved to a dark gold system. For the current audit and plan see `upgrade-plan.md`; for the current identity see `brand.md`.

**Project:** full redesign of neuralwork.net + a new brand identity for Neural Work, an AI product studio.  
**Deliverable:** a complete, responsive static website (7 core pages, 3 articles, 404, legal draft) with a documented brand system.

---

## 1. Strategy

### 1.1 The job
A founder arrives with an AI idea and a lot of uncertainty. They need to believe three things quickly:
1. These people understand product, not just models.
2. These people have shipped things and can prove it.
3. This is a small, senior partner I can talk to and hand off to.

### 1.2 Audience
- **Primary:** founders from idea to first users, usually pre-seed/seed, sometimes technical, often unsure whether to build.
- **Secondary:** existing product teams adding an AI workflow or needing a senior design/engineering partner.
- **Reader mode:** other studios and talent evaluating Neural Work's taste.

### 1.3 Positioning
> **Neural Work is a small senior AI product studio.** We take founders from the first hard question to a shipped product, and we build our own products to keep our judgment honest.

Category: AI product studio (strategy + product design + engineering).  
Name disambiguation: always pair the name with "AI product studio" and the products; use consistent metadata and structured data. Neural Work (neuralwork.net) is not neuralwork.ai.

### 1.4 Messaging platform
- **Brand line:** *Intelligence, put to work.*
- **Hero promise:** AI products, built to be used.
- **Value proposition:** one senior partner across strategy, design and engineering, with a shipping record of its own.
- **Pillars:**
  1. Product judgment before model choice.
  2. Design and engineering in one loop.
  3. Proof through our own products.
  4. Durable handoff, not dependency.
- **Proof:** eight shipped products; a named process; visible artifacts; honest, specific language.
- **CTA:** Start a project (project brief). Secondary: See our products.

### 1.5 Success criteria (site redesign)
- A visitor can explain what Neural Work does after 5 seconds.
- Every offer page answers: is this for me, what do I get, how long, what next.
- Products are browsable and visually credible.
- Contact path is clear, with a working fallback.
- Lighthouse-style goals: performance ≥ 95 static, accessibility ≥ 95, best practices ≥ 95, SEO ≥ 95; no layout shift from fonts; JS < 12 KB.
- WCAG 2.2 AA: contrast, keyboard, focus, targets, no motion traps.

---

## 2. Brand platform

### 2.1 Idea
**Signal × Work.** A signal is intelligence, a spark, a point of contact. Work is craft, product, shipping. The identity joins the two: an asterisk-like signal mark, editorial typography, and "product windows" (small working interfaces) as imagery. It should feel like a smart studio's notebook, not an AI startup's landing page.

### 2.2 Personality
Calm, exacting, curious, dry-humored, human. Senior, not corporate. Confident without hype.

### 2.3 Name & mark
- Wordmark: "Neural Work" in the display sans, with *Work* italic.
- Mark: a six-spoke "signal" asterisk with an off-center vermilion dot. Simple enough for a favicon, expressive enough for a hero.
- Lockups: stacked (mark above name), horizontal (mark + name), mark-only.

### 2.4 Color
| Token | Hex | Use |
|---|---|---|
| Paper | `#F3EFE6` | Base |
| Paper deep | `#E9E3D4` | Cards, alternate fields |
| Ink | `#15130E` | Text, dark sections |
| Ink soft | `#3B372E` | Secondary text on paper |
| Muted | `#655E50` | Meta, captions (AA on paper at ≥ 15px) |
| Signal | `#FF4A1C` | Accent, marks, indicators (never a text background) |
| Signal ink | `#B32A06` | Orange text on paper (AA) |
| Moss | `#3E4F3A` | Rare secondary field |
| Product tints | bone, sage, clay, mist, sand, lilac-grey | Product windows only |

Rules: paper or ink fields; one accent; no gradients; color never the only carrier of meaning. Primary buttons are ink with paper text and a signal dot; text never sits on `#FF4A1C`.

### 2.5 Typography
- **Display & body:** Instrument Sans (variable; 400 body, 500 display, 600 subheads) — one family for headlines and reading. Tight tracking on display (−.03 to −.045em), 1.6 line-height for body, max 68ch.
- **Labels:** IBM Plex Mono (400/500) — eyebrows, indices, metadata.
- Fallbacks: Georgia, system-ui, ui-monospace. Load only 3 families, `display=swap`, preconnect.

### 2.6 Voice
- Short sentences. Concrete nouns. Verbs first.
- Say what we do, who it's for, what changes.
- No "revolutionary", "cutting-edge", "seamless", "supercharge", "unlock the power".
- No invented clients, metrics, prices or testimonials. If we can't verify it, we don't say it.
- Address the reader as "you"; the studio as "we".

### 2.7 Motion
Inventory (all optional, all disabled under `prefers-reduced-motion`):
- Hero mark: slow rotation (24s) + one pulse on the dot.
- Reveal on scroll: 12px rise + fade, 500ms, once, stagger 60ms.
- Marquee: continuous 30s loop, pauses on hover/focus.
- Link/button: 160ms arrow shift, underline wipe.
- Product window: 240ms lift + chrome shift on hover.
- Page transitions: native `@view-transition` where supported.
Never: parallax, scroll-jacking, animated headlines per-letter, cursor effects.

### 2.8 Applications (branding deliverable)
- Web (this site) + favicon/social mark.
- Social avatar and LinkedIn banner spec.
- One-pager/presentation cover spec.
- Product badge system ("a Neural Work product") for the eight products.
- Business card spec (front: mark; back: name, studio line, URL).
These are documented in `docs/brand.md` with the system rules.

---

## 3. Information architecture

```
Home
├─ Services
├─ Products ── (8 product entries; no detail pages in this phase)
├─ Insights ── 3 articles
├─ About
├─ Contact (project brief builder → Tally)
├─ Privacy (draft)
└─ 404
```

Header: mark + wordmark, Services, Products, Insights, About, primary CTA "Start a project". Mobile: full-screen menu, numbered links, CTA, contact meta. Footer: big CTA, sitemap, elsewhere (LinkedIn), colophon.

---

## 4. Page blueprints

### Home
1. **Hero** (paper): eyebrow "AI product studio · Strategy, design, engineering"; H1 "AI products, built to be *used*."; one-paragraph promise; two CTAs; meta strip "Small senior team · Worldwide · Own products as proof"; signal mark visual.
2. **Marquee** (ink): capability words separated by signal marks.
3. **Positioning statement**: "One partner from first question to first user." + short copy.
4. **Services**: 3 numbered rows/cards (strategy, prototype sprint, product build), each with deliverables + link.
5. **Products**: 6 product windows in an editorial grid, categories, link to all.
6. **Principles**: sticky label + 3 statements (product thinking, UX & systems together, durable handoff).
7. **Process**: 4 steps (share context, choose the first bet, build together, ship with clarity).
8. **FAQ**: 5 questions with answers (details/summary).
9. **CTA panel** (ink): "Have an AI product worth exploring?" + brief CTA.

### Services
Hero ("Focused help for the *next hard decision*."), fit line, three engagement blocks with: who it's for, what you get, duration/format, outcome, next step. Then "How we work" (principles), "What we need from you", FAQ, CTA.

### Products
Hero ("Useful software, built with *care*."), intro, filter chips (All, Work, Reading, Writing, Data, Utilities, Accessibility, Careers), 8 product windows with name, line, category, link. Note "Built by Neural Work" + services cross-link. No fabricated app-store links: product names only, as on the source site.

### Insights
Hero ("Notes for building AI products with *clarity*."), 3 article cards with number, tag, reading time, summary. Article page: title, dek, meta, prose, key-takeaways callout, related links, CTA.

### About
Hero ("A studio for the *hard part*."), what we are, why own products, how we work, principles, "who we're for", FAQ, CTA. No invented team names, dates or locations beyond "Worldwide".

### Contact
Hero ("Tell us what you're *making*."), expectations ("What happens next" 3 steps), brief builder form (name, email, company, stage, help type, budget range, timeline, brief), copy-brief + Tally CTA; direct Tally link; response expectations (keep honest: "usually within two business days" is an invented SLA → instead: "We read every brief and reply when it's a fit."). Form never pretends to send: it validates, composes, copies, links to Tally.

### Privacy draft
Clearly labeled draft for review. Static site; no analytics/cookies by default; third-party Tally/LinkedIn links noted; contact route. Not legal advice.

### 404
Signal mark, "This page took an unplanned detour.", links home/services/products.

---

## 5. Content & proof model

- **Message hierarchy per page:** eyebrow → promise → proof → detail → action.
- **Proof types used:** own products (visual), process artifacts, principles, FAQs. No client logos or numbers that aren't in the source material.
- **Copy length:** hero ≤ 22 words for H1, ≤ 35 for dek; section intros ≤ 60; cards ≤ 30; FAQ answers 40–80.
- **SEO:** unique title/description per page, canonical paths, OG/Twitter tags, JSON-LD Organization + WebSite + Article for posts, sitemap, robots, semantic headings.
- **Machine readability:** one H1, descriptive links, structured lists, no text baked into images.

---

## 6. Design system

### Tokens
Spacing: 4/8/12/16/24/32/48/64/96/128 (plus fluid section padding).  
Radii: 0 for editorial cards; 2px for chips; 999px for pill buttons.  
Borders: 1px hairline `--line`; 2px focus ring offset 3px.  
Shadows: none by default; a 1px inset border instead. Depth comes from field color and rules.  
Type scale: 12, 14, 16, 17, 18, 20, 24, 28, 32, 40, 48, 64, 80, 104, 128 (clamped).

### Components
Skip link; header (sticky, scrolled state); mobile menu; buttons (primary signal, ghost, text-arrow); chips; index labels; numbered section head; product window (chrome, mini-UI, tint variants); service row; article card; prose; callout; FAQ details; form fields (label, hint, error, success); footer; marquee; CTA panel; 404.

### Grid
12-column, max 1320px, gutter clamp(20px, 5vw, 64px). Reading width 68ch. Asymmetric editorial placements (e.g., label col 1–3, content 4–12).

### States
Hover, focus-visible, active, disabled (n/a), error, success, loading (none needed), empty (filters with no results → message + reset).

### Responsive
Breakpoints 560, 760, 1024, 1280. Mobile-first CSS. Product grid: 1 → 2 → 3. Nav: menu below 900px. Tables/rows become stacked cards. Font clamps. Test at 320, 375, 768, 1024, 1440, 1920. 200% zoom.

### Accessibility
Contrast AA; visible focus; keyboard-complete menu (Escape, focus return, scroll lock); `aria-expanded`, `aria-current`, landmarks, skip link; alt text; no autoplay audio; reduced motion; form errors tied to fields with `aria-describedby` and a live region; target size ≥ 24px; no color-only states.

### Performance
Inline SVG only; no images except SVG; fonts (3 families, limited weights) with preconnect + swap; single CSS + single deferred JS; no libraries; lazy IntersectionObserver; target < 300 KB total transfer, JS < 12 KB minified.

---

## 7. Technical delivery

- **Stack:** plain HTML5, one CSS file, one vanilla JS file. No framework, no build step. Works from any static host and from `file://` for reading (JS features degrade gracefully).
- **Structure:**
  ```
  neuralwork-redesign/
    index.html services.html products.html insights.html about.html contact.html privacy.html 404.html
    insights/*.html
    assets/css/site.css
    assets/js/site.js
    assets/img/mark.svg favicon.svg
    sitemap.xml robots.txt README.md
    docs/research.md plan.md plan-review.md design-review.md brand.md
  ```
- **JS modules:** menu, sticky header, reveal, marquee pause (CSS), product filter, brief composer + clipboard with fallback, FAQ (native), year.
- **No-JS baseline:** all content readable; menu links shown inline fallback; form falls back to a plain textarea + Tally link.
- **Forms:** client-side only, no data leaves the browser; success = brief copied + Tally opened; clipboard failure = selectable textarea + message.
- **Print:** article and plan pages readable; nav/CTA hidden.
- **QA plan:** HTML validation, link check, keyboard walk, axe-style manual checks, contrast checks, 320/768/1440 screenshots, reduced-motion emulation, no-JS check, 200% zoom, cross-page nav consistency.
- **Acceptance criteria:** all pages render without console errors; every CTA works; filters and menu work by keyboard; all text meets AA; no horizontal scroll at 320; docs complete.

---

## 8. Measurement (non-fabricated)
No analytics are added. Recommended events if added later: `cta_start_project`, `product_card_open`, `insight_read`, `brief_copied`, `tally_opened`. Review monthly against the success criteria; qualitative founder interviews quarterly.

## 9. Risks & mitigations
- **Inventing proof** → use only source facts; mark drafts.
- **Editorial type feels generic** → own the signal mark + product windows + mono index system; avoid stock imagery.
- **Product windows add weight** → pure HTML/CSS/SVG, no images.
- **Form without backend** → be explicit; copy + Tally handoff.
- **Brand collision** → consistent "AI product studio" descriptor + structured data.
- **Scope creep (8 product pages)** → deferred; products index is the phase-1 surface.

## 10. Honesty constraints
Never invent: clients, logos, testimonials, metrics, prices, team names, founding dates, offices, app-store links, legal text, email addresses. Mark draft legal copy as draft.
