# Neural Work — audit, research and upgrade plan (v6)

**Date:** 21 December 2026
**Scope:** the dark "fibre" version of the site (Geist, warm near-black, gold signal).
**Goal:** more breathing space, relevant graphics, and a measurable lift in UX, UI, SEO and accessibility.

Status key: **Done** = implemented in this round. **Next** = recommended, not built.

---

## 1. Audit of the existing build

Measured in the browser on 9 pages. Contrast was first sampled while text was still fading in, which produced false 1.0:1 readings; those were discarded and contrast was re-measured with animation off (results in `design-review.md`, v6).

| Area | Finding | Severity |
|---|---|---|
| Accessibility | Hero fibres and the marquee animate indefinitely with no way to pause them (WCAG 2.2.2, Level A) | High |
| Accessibility | Footer column labels are 3.54:1 at 10.5 px (needs 4.5:1) | High |
| Accessibility | Footer links, arrow links and breadcrumbs are 14–23 px tall (2.5.8 asks for 24 px or spacing) | Medium |
| Accessibility | No `scroll-padding`, so a focused element can sit under the sticky header (2.4.11) | Medium |
| UX | Product cards lift on hover but are not links: a false affordance | High |
| UX | Sections sit close together; rows and grids feel dense at desktop widths | Medium |
| UI | After the hero, the page is text and hairlines only; nothing visual carries the story | Medium |
| SEO | Structured data on 2 of 11 pages; home uses `ProfessionalService`, which expects an address | Medium |
| SEO | Titles up to 79 characters, descriptions up to 178 | Low |
| SEO | `theme-color`, favicon and share image still use the retired light palette | Low |
| Docs | Brand guidelines describe the retired paper-and-vermilion system | Low |

What already works: one H1 per page, no skipped heading levels, every link and button has a name, canonical URLs, sitemap, real text (no text in images), no third-party requests.

---

## 2. Research summary

**Accessibility (W3C WCAG 2.2, WebAIM, MDN, NN/g)**
- The 2.2 additions that apply here: focus not obscured by sticky headers (2.4.11), 24 px targets or enough spacing (2.5.8), consistent help placement (3.2.6).
- Dark themes must meet the same ratios as light ones: 4.5:1 text, 3:1 large text and UI parts. Common failures are muted grey text, thin borders and focus rings tuned for white pages.
- Avoid pure black with pure white (halation, worst with astigmatism). A dark warm grey with off-white text reads better. This site uses `#0e0904` and `#f5f4f7`.
- Dark is a preference, not a fix. Guidance is to follow the system setting and let people override it.

**SEO and AI search (Google Search Central, studies of agency sites)**
- Google states that AI Overviews and AI Mode use the normal index: no special markup or file is required. Crawlable pages, clear headings and answers in visible text matter most.
- Structured data is still worth having for accuracy and rich results. For a studio: Organization and WebSite on the home page, Service on service pages, BreadcrumbList on deep pages, Article on posts. Mark up only what is visible.
- FAQ rich results were removed from Google Search in May 2026. FAQ markup is harmless but is not a traffic tactic.
- `llms.txt` is ignored by Google Search and undocumented for other engines. Cheap to publish, no proven benefit.

**Design trends, late 2026 (measured galleries and trend reviews)**
- Dark, restrained palettes with one accent; typography-led layouts; visible hairlines and strict grids.
- Motion moved from decoration to purpose. Scroll-jacking and heavy decorative WebGL are fading; light reveals and native CSS effects are in.
- Hand-made detail (custom diagrams, illustration, unusual grids) is the counter to AI-generated sameness.
- Award sites are dark more often (31% vs 11%), more minimal, and shorter.

**What this means for Neural Work:** keep the dark gold direction and the single WebGL moment in the hero, give the content more room, and replace "text plus rules" with a small set of custom diagrams that explain the studio's work.

---

## 3. Plan

### UI: breathing space — Done
- Section padding raised from 72–136 px to 104–208 px; page gutters from 20–56 px to 22–104 px.
- More room in section heads, service rows, product grid, principles, process, FAQ, CTA and footer.
- Body line-height 1.65, prose 1.8.

### UI: relevant graphics — Done
All vector, no photography, each tied to content:
1. **Signal path** (home): fibres leave a first question, pass three gates (strategy, prototype, build) and converge on first users.
2. **Service glyphs** (home, services): diverging options with one chosen path; an iteration loop; stacked layers with a signal through them.
3. **Lattice** (home, about): a small network diagram captioned User, Product, System, Outcome.
4. **Fibre fan** (inner page heroes, CTA): a static echo of the home hero.
5. **Process line**: four steps joined by one line with nodes.
6. New favicon and share image in the dark palette.

### UX — Done
- Product cards link to their live pages on neuralwork.net (all eight verified to return 200).
- A "Pause motion" control stops the fibres, marquee and diagram pulse, and remembers the choice.
- Hero copy contrast raised over the fibre field.

### Accessibility — Done
- Pause control (2.2.2); `scroll-padding-top` (2.4.11); 24 px minimum on footer, arrow and breadcrumb links (2.5.8).
- Footer labels raised to pass 4.5:1.
- `prefers-contrast: more` and `forced-colors` handling.

### SEO — Done
- Organization and WebSite on home; Service ×3 on services; BreadcrumbList on inner pages; FAQPage where answers are visible; Article kept on posts (no invented dates).
- Titles ≤ 60 characters, descriptions ≤ 160.
- `theme-color` updated; `llms.txt` added, with the caveat above.

### Next (recommended, not built)
- **Light theme** following `prefers-color-scheme` with a toggle. The research supports it, but it is a brand decision and needs a second tested palette.
- **Real publish dates and authors** on the three articles, then add them to Article markup.
- **Self-review with a screen reader** (VoiceOver, NVDA) and on physical phones.
- **Case studies**: the strongest missing proof. Needs real client material.
- **Analytics** with consent, to measure the brief funnel.

---

## 4. Sources
- W3C, WCAG 2.2 and Understanding documents: https://www.w3.org/TR/WCAG22/
- WebAIM WCAG 2 checklist: https://webaim.org/standards/wcag/wcag22
- MDN, color contrast: https://developer.mozilla.org/en-US/docs/Web/Accessibility/Guides/Understanding_WCAG/Perceivable/Color_contrast
- NN/g, dark mode issues: https://www.nngroup.com/articles/dark-mode-users-issues/
- Google Search Central, structured data gallery: https://developers.google.com/search/docs/appearance/structured-data/search-gallery
- OrangeOrange, AI search readiness of 686 agency sites: https://orangeorange.agency/insights/ai-search-readiness-study
- AnalogWP, answer engine optimization (Google guidance summary): https://analogwp.com/answer-engine-optimization
- UI Discovery, trends from 2,616 homepages: https://uidiscovery.com/trends
- KampaignLab, 2026 trends that stuck and faded: https://www.kampaignlab.com/web-design-development/web-design-in-2026-the-trends-that-stuck-and-the-ones-that-faded
- OBC Studio, web design trends 2026: https://obcstudio.com/blog/web-design-trends-2026
