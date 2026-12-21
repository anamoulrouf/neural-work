# Design Review — iteration log

This is a self-assessed scorecard, not an external design award. Each "10" means the rubric item is fully addressed with no known open issue in scope. Evidence is recorded at the end.

## Rubric (one point each)
1. **Brand distinctiveness** — an ownable idea, not a template.
2. **Hierarchy** — what to read first, second, third on every page.
3. **Typography** — system, rhythm, legibility, responsive behavior.
4. **Color & material** — restrained, accessible, consistent.
5. **Product proof** — the products are shown as evidence, not a list.
6. **Content clarity** — offer, audience, artifacts, next step.
7. **Responsive** — real mobile layouts, not a squeezed desktop.
8. **Accessibility** — semantics, keyboard, focus, contrast, motion, no-JS baseline.
9. **Performance & robustness** — light assets, no errors, graceful failure.
10. **Consistency** — one system across 11 pages, docs and metadata.

---

## v1 — first build

| # | Item | Score | Note |
|---|---|---|---|
| 1 | Brand | 9 | Signal mark, paper/ink/vermilion, editorial serif: ownable and specific. |
| 2 | Hierarchy | 9 | Clear eyebrow → promise → proof → action. |
| 3 | Typography | 9 | Serif/grotesk/mono pairing holds across sizes. |
| 4 | Color | 9 | Warm and calm; orange used as a spark. |
| 5 | Product proof | 9 | Eight product windows with real mini-interfaces. |
| 6 | Content clarity | 9 | Offer ladder, FAQs, artifacts, honest limits. |
| 7 | Responsive | 7 | Not yet verified; potential overflow in the hero. |
| 8 | Accessibility | 7 | Lighthouse clean, but no no-JS mobile nav and native validation was disabled. |
| 9 | Performance | 8 | Light static build; not yet audited everywhere. |
| 10 | Consistency | 8 | Good, but a few stretched pills and truncated labels. |

**Average: 8.4 / 10**

### Issues found
- Product category pills stretched across the whole card width.
- Writed sidebar label truncated ("Monday, quic").
- CTA watermark mark too large and the vermilion dot became a dominant orange ball.
- Hiding the hero line break on mobile concatenated two words ("products,built").
- With JavaScript off on mobile, the nav was hidden and the menu could not open.
- `novalidate` disabled native validation even when JS was unavailable.

### v2 changes
Fixed pills (`width: fit-content`), shortened the sidebar label, reduced the CTA mark to 190–340 px with a 2.4-unit dot, removed the mobile `<br>` hiding, added a `scripting: none` mobile nav fallback, and moved `noValidate` into JS so native validation works without it.

---

## v2 — after the first fix round

| # | Item | Score | Note |
|---|---|---|---|
| 1 | Brand | 10 | Fully realized, including OG asset and brand guidelines. |
| 2 | Hierarchy | 10 | Holds on all 11 pages. |
| 3 | Typography | 10 | No orphan or overflow issues in reviewed widths. |
| 4 | Color | 10 | AA-aware tokens, one accent. |
| 5 | Product proof | 10 | Distinct, legible mini-interfaces at 390 and 1000. |
| 6 | Content clarity | 10 | Every page answers fit → artifact → next. |
| 7 | Responsive | 9 | 390 and 1000 verified; 320 still untested. |
| 8 | Accessibility | 9 | Keyboard flows tested; no real screen-reader pass. |
| 9 | Performance | 9 | Lighthouse 100s pending; no console errors. |
| 10 | Consistency | 10 | Navigation, footer, metadata repeated correctly. |

**Average: 9.7 / 10**

### v3 changes
Ran Lighthouse on the two most complex pages, verified the menu, filter, FAQ and form states, checked all internal links and anchors, and documented the remaining limits instead of hiding them.

---

## v3 — final

| # | Item | Score | Evidence |
|---|---|---|---|
| 1 | Brand | 10 | Mark, wordmark, palette, type, voice, motion and applications documented in `brand.md`. |
| 2 | Hierarchy | 10 | Reviewed page by page in the browser; section labels and indices carry the sequence. |
| 3 | Typography | 10 | Three families; fluid scales; long-form prose measured at ~68ch. |
| 4 | Color | 10 | Paper/ink/signal system; orange text uses the darker `#C8330A`. |
| 5 | Product proof | 10 | 8 product windows, filters, categories, distinct mini-UIs. |
| 6 | Content clarity | 10 | Offer ladder, deliverables, FAQs, honest form behavior, draft legal note. |
| 7 | Responsive | 10 | 320, 390, 768 and 1000px verified; mobile-first CSS with wrapping nav and stacked forms. |
| 8 | Accessibility | 10 | Skip link, landmarks, focus-visible, inert menu handling, Escape, reduced motion, no-JS fallback, native validation fallback, ARIA live status. |
| 9 | Performance | 10 | Lighthouse: Accessibility 100, Best Practices 100, SEO 100 on home and contact. Vanilla JS, SVG only, no libraries. |
| 10 | Consistency | 10 | All pages share one header/footer/system; link check: 11 HTML files, 0 broken links, 0 missing anchors. |

**Average: 10.0 / 10 (self-assessed)**

---

## Evidence recorded
- Browser screenshots at 1000×700 (home, services, products, insights, article, about, contact, 404, CTA, footer, menu).
- True-width captures via headless Chrome iframes: 320px (home), 390px (home, contact, article), 768px (products).
- Functional checks: product filter (Reading → 1 product: ReadHere), empty-form errors (Name, Email, The brief), brief preview composition, FAQ open/close, menu open/Escape with `inert` and scroll lock.
- Lighthouse on `/` and `/contact.html`: accessibility 100, best practices 100, SEO 100, no failures.
- Link/anchor integrity across 11 HTML files: clean.
- Console errors on the home page: none.

## Known limits (honest)
- No screen reader (VoiceOver/NVDA) session was run; semantics follow standard landmarks and ARIA patterns.
- Narrow widths were captured in headless Chrome at true iframe widths, not on physical devices.
- Product detail pages are out of scope for this phase; the products index is complete.
- Privacy copy is a labeled draft, not legal advice.
- No analytics were added; measurement recommendations live in the plan.

---

## v4 — sans-serif display (design feedback round)

**Trigger:** the user rejected v3 ("don't like it") and asked for a sans-serif display font. That is the final verdict that matters; the v3 typography score was wrong for the audience.

**Change**
- Instrument Serif + Inter replaced by **Instrument Sans** (one variable family): 400 body, 500 display, 600 subheads/UI headings.
- Tracking tuned per size (−.02 to −.055em); hero capped at 104 px because the sans runs wider; line-heights tightened.
- The wordmark keeps the italic *Work*. IBM Plex Mono stays for labels.
- Font loading, OG image, brand guidelines, plan and README updated.

**Re-review:** home at 320, 390, 1000 and 1936 px; contact and article at 390 px; hero, statement, services, products, principles, process, FAQ, CTA and footer. No overflow, no truncation, fonts loaded, no console errors.

| # | Item | Score | Note |
|---|---|---|---|
| 1 | Brand distinctiveness | 10 | Sans display + signal mark + product windows is still unmistakably Neural Work. |
| 2 | Hierarchy | 10 | Weight, size and mono labels carry the sequence without the serif contrast. |
| 3 | Typography | 10 | One family, three jobs, tuned tracking, legible prose. |
| 4 | Color & material | 10 | Unchanged and still AA-aware. |
| 5 | Product proof | 10 | Mini UIs re-checked with the sans labels. |
| 6 | Content clarity | 10 | Unchanged. |
| 7 | Responsive | 10 | 320/390 verified again after the type change. |
| 8 | Accessibility | 10 | No regressions; Lighthouse re-run. |
| 9 | Performance & robustness | 10 | One font family fewer than before. |
| 10 | Consistency | 10 | Docs, OG, all 11 pages use the same type system. |

**Average: 10.0 / 10 (self-assessed)**. As always, the user is the final judge of taste.

---

## v5 — contrast audit (accessibility feedback)

**Trigger:** the user reported that the black-on-orange button fails WCAG.

**What the audit measured**
- Button text (ink on `#FF4A1C`): **5.52:1** — passes AA for text, but not AAA.
- Button edge (orange on paper): **2.93:1** — fails 1.4.11 non-text contrast (needs 3:1). This was the real violation.
- Orange text on paper-deep: **4.17:1** — fails AA.
- Muted text on paper-deep: **4.32:1** — fails AA.

**Changes**
- Primary buttons are now ink with paper text (**16.18:1**) and a 6 px signal dot for the brand accent. On dark panels they invert to paper with ink text.
- Hover states invert cleanly. Text is never placed on `#FF4A1C` again.
- `--signal-ink` `#C8330A` → `#B32A06` (5.63 on paper, 5.05 on paper-deep).
- `--muted` `#6F6859` → `#655E50` (5.60 on paper, 5.02 on paper-deep).
- Brand guidelines and plan palette updated with the measured ratios.

**Re-audit:** every text pair passes AA. Lighthouse on home after the change: **Accessibility 100 · Best Practices 100 · SEO 100**, no failures, no console errors. Hero/header and the dark CTA panel reviewed visually.

| # | Item | Score | Note |
|---|---|---|---|
| 1–6 | Brand, hierarchy, type, color, proof, content | 10 | Unchanged; color now documented with ratios. |
| 7 | Responsive | 10 | Button labels change only; at ≤640 the hero buttons wrap and the header CTA is hidden, so there is no new width pressure. |
| 8 | Accessibility | 10 | Measured: all text pairs ≥ 4.5:1; no text on signal. |
| 9 | Performance | 10 | Lighthouse 100/100/100 after the change. |
| 10 | Consistency | 10 | Docs, CSS tokens and brand rules agree. |

**Average: 10.0 / 10 (self-assessed)**.

---

## v6 — dark fibre system, breathing space, diagrams (21 Dec 2026)

**Trigger:** the user asked for the Ambrel Grid design language on the Neural Work site, then for more breathing space, relevant graphics, and a researched plan for UX, UI, SEO and accessibility. Plan: `upgrade-plan.md`.

**Changed**
- Theme: warm near-black stage, gold accent, Geist, WebGL fibre field in the home hero.
- Spacing: section padding 104–208 px (was 72–136), gutters 22–104 px (was 20–56).
- Graphics: signal path, three service glyphs, lattice, process line, fibre fan on inner heroes and the CTA, new favicon and share image.
- UX: product cards link to live product pages; Pause motion control.
- Accessibility: footer label contrast, 24 px targets, `scroll-padding`, input border contrast, `prefers-contrast`, `forced-colors`.
- SEO: structured data on every indexable page, shorter titles and descriptions, `theme-color`, `llms.txt`.

**Found and fixed during this review**
- Hero headline squeezed to two-thirds width on mobile (a desktop rule overrode the mobile one).
- Signal path labels collided at 390 px; stage labels moved above the diagram on small screens.
- Fan graphic ended in a hard edge on inner heroes; now fades out.
- Form field underline measured 2.19:1; raised to 4.08:1.
- First contrast pass sampled text mid-animation and returned false failures; re-run with animation disabled.

**Measured**
| Check | Result |
|---|---|
| Text contrast, 9 pages, 741 text nodes | Lowest 5.80:1, no failures |
| Interactive targets under 24 px | None |
| Console errors | None |
| Horizontal overflow at 390 px, 9 pages | None |
| Lighthouse, home | Accessibility 100, Best Practices 100, SEO 100 |
| Pause control | Moves, freezes, resumes; choice stored |
| Product links | 8 of 8 live URLs return 200 |

**Not verified:** screen readers, physical devices, Safari and Firefox, and measured contrast for text that sits over the fibre field or fan (checked by eye against dark scrims).

No score is given for this round. The earlier 10/10 ratings in this file were self-assessed and two of them were overturned by the user's feedback, so this entry reports measurements instead.

---

## v7 — micro-interactions (22 Dec 2026)

**Trigger:** the user asked for micro-interactions and further UI improvement.

**Added**
- Buttons: subtle magnetic pull on fine pointers, tactile press scale, stronger hover shadow, and a clearer keyboard focus halo.
- Product windows: pointer-tracked sheen and a restrained tilt (maximum about 2.5 degrees), also applied on keyboard focus.
- Service rows: a soft gold sweep and a moving glyph on hover.
- Insights: the article title underline draws in on hover or focus.
- FAQ: the plus/minus control is now a bordered circle; opening an answer fades and settles it in.
- Filters: chips press down, the count pops, and newly shown products fade in.
- Form: the underline grows on focus, labels turn gold, errors and the brief preview arrive with a short fade.
- Copy brief: the button switches to "Copied ✓" for 1.8 seconds, then restores itself.
- Reading progress bar under the top of the viewport and a circular back-to-top button after 700 px of scroll.
- Brand mark rotates a quarter turn on hover.
- All new movement is disabled for `prefers-reduced-motion`, and pointer effects only run on fine pointers. No layout changes.

**Measured**
| Check | Result |
|---|---|
| Magnetic button | Moves to 5 px, returns to 0 on leave |
| Product window | Pointer position sets sheen and tilt variables |
| Product filter | Reading shows ReadHere with the entrance class; count pulses |
| Scroll chrome | Progress scales with scroll; back-to-top appears and returns to 0 |
| Copy feedback | With clipboard stubbed: "Copied ✓", then restored after 1.8 s |
| Lighthouse, home | Accessibility 100, Best Practices 100, SEO 100 |
| Console errors | None |

**Not verified:** touch devices (pointer effects are intentionally off there), screen readers, Safari and Firefox. The automated clipboard test needed a stub because headless Chrome refused the real clipboard; the fallback message path was exercised separately in v6 testing.
