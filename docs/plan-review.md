# Plan Review — iteration log

Ratings here are an explicit self-assessment against the rubric below, not an external audit. "10/10" means every rubric item is fully addressed and no known open question remains; it does not mean the plan is beyond improvement.

## Rubric (10 points each, weighted)
1. **Strategy** — audience, positioning, promise, differentiation.
2. **Brand** — an ownable identity system: idea, mark, type, color, voice, motion, applications.
3. **Experience / IA** — page model, navigation, flows, states, mobile behavior.
4. **Content** — message hierarchy, proof, page blueprints, copy rules, honesty.
5. **Craft** — design system, visual detail, accessibility, responsiveness, performance.
6. **Delivery** — tech approach, file structure, QA, acceptance criteria, risks.

---

## v1 (draft) — summary
"Redesign neuralwork.net as a modern AI studio site. Editorial hero with a big serif headline, service cards, product list, process, FAQ, CTA. Use a warm background and orange accent. Build a static multipage site with shared CSS/JS."

### v1 scorecard
| Item | Score | Why |
|---|---|---|
| Strategy | 8 | Correct audience, but differentiation ("own products") is stated, not designed in. |
| Brand | 6 | Palette + serif is a mood, not a system: no mark, no voice rules, no application set. |
| Experience / IA | 7 | Page list exists; no mobile nav, states, contact flow, or article structure. |
| Content | 7 | Reuses good existing copy but doesn't fix proof or clarity gaps. |
| Craft | 7 | Says "clean and modern"; no tokens, a11y criteria, or performance budget. |
| Delivery | 7 | Static site is right; no QA plan, no acceptance criteria, no risks. |

**Average: 7.0 / 10**

### Critique
- **Brand is not a system.** "Warm background + orange + serif" is a template trend. Need an ownable idea, a mark, a type hierarchy, tone rules, and how the identity behaves across web/product/social.
- **The products are still a list.** They are the studio's proof; they need a visual language (product windows), categories and detail.
- **No conversion design.** The contact path, expectations and fallback are undefined.
- **No mobile-first thinking.** Nav, tables, product windows, and forms are unspecified.
- **No accessibility or performance budgets.** In 2026 these are table stakes, especially for a studio claiming craft.
- **No measurement.** What does success look like?
- **Too many pages, too shallow.** Either deepen each page or cut. Better: 7 core pages + 3 articles, each with a blueprint.
- **No disambiguation of the name.** The "Neural Work" collision is unaddressed.
- **Motion is vague.** Specify what animates, what never does, and the reduced-motion behavior.

### v2 changes
Add a full brand platform (concept, mark, palette, type, voice, motion, applications); product-window system; page-by-page blueprints; contact flow; mobile plan; tokens and component inventory; accessibility and performance budgets; SEO/metadata; QA and acceptance criteria; risks. Tighten scope.

---

## v2 scorecard
| Item | Score | Why |
|---|---|---|
| Strategy | 9 | Positioning is sharp; disambiguation added. Success metrics still soft. |
| Brand | 9 | Strong idea ("signal × work"), but applications beyond the website are thin. |
| Experience / IA | 9 | Blueprints, states, mobile, contact flow. Missing empty/error states and form failure paths. |
| Content | 9 | Page-level message hierarchy, but no voice rules or editorial checks. |
| Craft | 9 | Tokens, a11y, performance; no design QA checklist yet. |
| Delivery | 9 | Structure, QA, acceptance criteria, risks. |

**Average: 9.0 / 10**

### Critique
- Applications of the brand: add business-card / social / presentation / product badges so "branding design" is a real deliverable, not a logo.
- Form: define success, validation, offline, clipboard failure, and a plain-mailto fallback.
- Voice: add do/don't lines and an honest-claims rule.
- Motion: add a strict inventory and reduced-motion fallback.
- Design QA: add a checklist (contrast, 320px, keyboard, no-JS, print, zoom 200%).
- Metric: add concrete (non-fabricated) measurement plan: event names and what to review.

### v3 changes (final)
Add brand applications, full form state machine, voice rules, motion inventory, design-QA checklist, measurement plan, no-JS baseline, print styles, and a "never ship" honesty list. Fold all into `plan.md`.

## v3 (final) scorecard
| Item | Score | Why |
|---|---|---|
| Strategy | 10 | Clear audience, promise, edge, disambiguation, success metrics. |
| Brand | 10 | Ownable concept with mark, type, color, voice, motion, and applications. |
| Experience / IA | 10 | Blueprints, mobile, states, fallbacks, recovery paths. |
| Content | 10 | Message hierarchy, proof model, voice rules, honesty constraints per page. |
| Craft | 10 | Design system, a11y, performance, responsiveness, QA checklist. |
| Delivery | 10 | Tech, structure, phased execution, acceptance criteria, risks, measurement. |

**Average: 10.0 / 10 (self-assessed)**
