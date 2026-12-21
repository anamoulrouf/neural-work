# Neural Work — website

A redesign of **neuralwork.net** for Neural Work, an AI product studio working with founders on strategy, product design and engineering.

Static site: HTML, CSS and vanilla JavaScript. No framework, no build step required to run it, no third-party requests.

## Run locally

```bash
python3 -m http.server 4173
# open http://127.0.0.1:4173
```

## Pages

| Page | File |
|---|---|
| Home | `index.html` |
| Services | `services.html` |
| Products | `products.html` |
| Insights | `insights.html` and `insights/*.html` (3 articles) |
| About | `about.html` |
| Start a project | `contact.html` |
| Privacy (draft) | `privacy.html` |
| Not found | `404.html` |

## Structure

```
├── *.html, insights/*.html
├── assets/
│   ├── css/site.css       structure, components, responsive, print
│   ├── css/fibre.css      theme, spacing, graphics, accessibility
│   ├── js/site.js         menu, reveals, filters, brief builder, pause control
│   ├── js/shaders.js      GLSL for the hero fibre field
│   ├── js/fibres.js       WebGL2 renderer for the hero (home only)
│   ├── fonts/             Geist 400, 500, 600 (woff2, SIL OFL)
│   └── img/               mark, favicon, fan, share image
├── tools/build.mjs        generates graphics, inline diagrams, product links, structured data
├── docs/                  research, plans, brand guidelines, review log
├── llms.txt, robots.txt, sitemap.xml
```

`node tools/build.mjs` regenerates the vector assets and rewrites the generated blocks in the pages (marked `<!-- g:name -->`). It is safe to run repeatedly. The site works without running it.

## Design

A warm near-black stage, gold signal fibres and one typeface (Geist). The home hero is a live WebGL2 fibre field; every other graphic is a static vector diagram tied to the content. Details in `docs/brand.md`.

Micro-interactions are deliberately small: magnetic buttons, product-window sheen and tilt, animated filter and form feedback, a copy confirmation, reading progress and back-to-top. They run only on fine pointers and are disabled under `prefers-reduced-motion`.

## Accessibility

- WCAG 2.2 AA is the target. Measured on 9 pages: 741 text nodes, lowest contrast 5.80:1, no interactive target under 24 px.
- A **Pause motion** control stops the hero field and marquee and remembers the choice. `prefers-reduced-motion` stops them by default.
- Skip link, landmarks, visible focus, keyboard menu with `inert` background, `scroll-padding` under the sticky header, `prefers-contrast` and `forced-colors` handling.
- Without WebGL2 the hero shows a static background. Without JavaScript all content is readable and the form falls back to native validation.

## SEO

- One H1 per page, titles ≤ 60 characters, descriptions ≤ 160, canonical URLs, sitemap, share image.
- JSON-LD: Organization, WebSite and FAQPage on home; three Service entities and FAQPage on services; BreadcrumbList on inner pages; Article on posts.
- Product cards link to the live product pages on neuralwork.net.
- `llms.txt` is included. Google Search ignores it; treat it as optional.

## Verified

- Lighthouse on the home page: Accessibility 100, Best Practices 100, SEO 100.
- No console errors on any page.
- No horizontal overflow at 390 px on any page.
- Pause control: field moves while running, freezes when paused, resumes on play.
- Micro-interactions: magnetic buttons, product tilt, filter feedback, copy confirmation, scroll progress and back-to-top exercised in Chromium.

## Known limits

- Contrast was computed against the flat page colour. Text over the fibre field and the fan relies on dark scrims and was checked by eye, not measured.
- No screen reader session and no physical-device testing were run.
- Tested in Chromium only.
- Articles carry no publish date or author, so Article markup has none.
- The privacy page is a draft, not legal advice.
- Dark theme only. A light theme is recommended in `docs/upgrade-plan.md`.

## Documents

- `docs/upgrade-plan.md` — current audit, research summary and plan
- `docs/brand.md` — brand guidelines
- `docs/design-review.md` — review log across iterations
- `docs/research.md`, `docs/plan.md`, `docs/plan-review.md` — the original research and plan (first, light version)
