# Neural Work — Brand Guidelines

The current identity: a warm near-black stage, gold signal fibres, and Geist. It replaces the earlier paper-and-vermilion system.

---

## 1. The idea

**Signal × Work.** A signal is intelligence, a spark, a point of contact. Work is craft, product, shipping. The identity shows signals as fine gold fibres: they fan out from one point, pass through decisions, and converge on something people can use.

**Personality:** calm, exacting, curious, human. Senior, not corporate.

## 2. Name and descriptor

- Name: **Neural Work**
- Descriptor: **AI product studio**, always near the name in the first screen, the title and metadata.
- Reason: the name is close to other AI companies (for example neuralwork.ai). Consistency disambiguates.

## 3. Mark and wordmark

- **Mark:** six rounded spokes around a gold dot. `assets/img/mark.svg` (spokes inherit `currentColor`).
- **Favicon:** `assets/img/favicon.svg`: dark tile, off-white spokes, gold dot.
- **Wordmark:** "Neural" in Geist 600, "*Work*" in Geist 400 italic, gold.
- Minimum size 16 px. Clear space: one dot diameter on every side.
- Do not recolour the dot, add glow or 3D, or place the mark on a busy photo.

## 4. Colour

| Token | Value | Role |
|---|---|---|
| Stage | `#0e0904` | Page background |
| Surface | `#171208` | Cards, callouts, previews |
| Text | `#f5f4f7` | Headings and primary text |
| Text soft | `rgba(245,244,247,.72)` | Body copy |
| Muted | `rgba(245,244,247,.55)` | Captions and metadata |
| Gold | `#e7bd64` | Accent words, numbers, nodes, fibres |
| Highlight | `#f7e6c4` | Primary buttons, bright nodes, focus ring |
| Deep | `#a56e36` | Far ends of fibres |
| Line | `rgba(231,189,100,.16)` | Hairlines between sections and rows |
| Control | `rgba(231,189,100,.56)` | Input and control borders |

**Measured contrast (WCAG 2.x ratios)**

| Pair | Ratio |
|---|---|
| Text on stage | 18.09:1 |
| Text soft on stage | 9.42:1 |
| Muted on stage | 5.80:1 |
| Muted on surface | 5.74:1 |
| Gold on stage | 11.19:1 |
| Highlight on stage | 16.11:1 |
| Dark text `#171006` on highlight button | 15.34:1 |
| Control border on stage | 4.08:1 |

Rules
- One accent: gold. No second hue.
- Hairlines (`Line`) are decoration only. Anything that marks an input or control uses `Control`, which passes 3:1.
- Never use colour alone to carry meaning.
- Text over the fibre field always sits on a dark scrim.

## 5. Typography

One family, **Geist**, self-hosted (`assets/fonts`, weights 400, 500, 600).

| Role | Weight | Notes |
|---|---|---|
| Display (H1, H2) | 500 | Tracking −.03 to −.045em, line-height .96–1.04 |
| Subheads (H3) | 600 | Tracking −.02em |
| Body | 400 | 16–19 px, line-height 1.65, 50–75 characters |
| Labels | 500 | 10–10.5 px, uppercase, tracking .12–.24em |

Italic gold marks one phrase per headline: *used*, *first users*, *proof of work*. Never a whole sentence.

## 6. Graphics

No photography. Every graphic is vector and tied to content.

| Graphic | Where | Meaning |
|---|---|---|
| Fibre field (WebGL) | Home hero | Signals leaving one point |
| Fibre fan (`fan.svg`) | Inner page heroes, CTA | Static echo of the hero |
| Signal path | Home | First question → strategy → prototype → build → first users |
| Service glyphs | Home, services | Choosing one path; an iteration loop; stacked layers |
| Lattice | Home, about | User, product, system and outcome as one network |
| Process line | Home | Four steps on one line |
| Product windows | Home, products | Miniature interfaces of the studio's own products |

Diagrams and the fan are produced by `tools/build.mjs`.

## 7. Motion

- The hero fibre field and the marquee are the only continuous motion. A **Pause motion** control stops both and remembers the choice.
- Reveals rise 12 px and fade once. Hovers take 160–240 ms.
- `prefers-reduced-motion` stops all continuous motion and shows content immediately.
- No scroll-jacking and no per-letter headline animation.

## 8. Voice

- Lead with the user problem, then the AI.
- Short sentences, concrete nouns, verbs first.
- Avoid "cutting-edge", "revolutionary", "seamless", "supercharge".
- No invented clients, logos, testimonials, metrics, prices or team names.

## 9. Layout

- 12-column grid, 1280 px maximum, gutters 22–104 px.
- Sections are separated by 104–208 px and a hairline that starts with a small gold node.
- Section heads: numbered eyebrow, headline at left, short supporting line at right.

## 10. Assets

- `assets/img/mark.svg`, `favicon.svg`, `fan.svg`, `og.png` (1200×630)
- `assets/css/site.css` (structure) and `assets/css/fibre.css` (theme, spacing, graphics)
