// Neural Work · graphics and metadata build step.
// Generates the vector assets and writes the inline diagrams, product links
// and structured data into the static pages. Safe to run repeatedly.
//   node tools/build.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(join(root, p), 'utf8');
const write = (p, s) => writeFileSync(join(root, p), s);
const SITE = 'https://neuralwork.net';

function prng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const n = (v) => Number(v.toFixed(1));

/* ---------------------------------------------------------------- assets */

function fanSvg() {
  const rand = prng(20261221);
  const W = 1200, H = 800, ox = 1200, oy = 400;
  const paths = [], beads = [];
  for (let i = 0; i < 64; i++) {
    const band = Math.floor(rand() * 7);
    const a = (band / 6 - 0.5) * 1.25 + (rand() - 0.5) * 0.09;
    const L = 720 + rand() * 330;
    const ex = ox - Math.cos(a) * L;
    const ey = oy + Math.sin(a) * L * 0.92;
    const c2y = oy + (ey - oy) * 0.3 + (rand() - 0.5) * 14;
    paths.push(`<path d="M${ox} ${oy}C${ox - 190} ${oy} ${ox - 360} ${n(c2y)} ${n(ex)} ${n(ey)}" stroke-width="${n(0.5 + rand())}" opacity="${n(0.22 + rand() * 0.5)}"/>`);
    if (rand() < 0.7) {
      const r = rand();
      beads.push(`<circle cx="${n(ex)}" cy="${n(ey)}" r="${n(0.9 + r * r * 2.4)}" opacity="${n(0.35 + rand() * 0.5)}"/>`);
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" fill="none">
<defs>
<linearGradient id="g" gradientUnits="userSpaceOnUse" x1="1200" y1="0" x2="260" y2="0">
<stop offset="0" stop-color="#fff3d6"/><stop offset=".18" stop-color="#e7bd64" stop-opacity=".95"/><stop offset=".7" stop-color="#a56e36" stop-opacity=".55"/><stop offset="1" stop-color="#a56e36" stop-opacity=".22"/>
</linearGradient>
<radialGradient id="c" gradientUnits="userSpaceOnUse" cx="1200" cy="400" r="210">
<stop offset="0" stop-color="#f7e6c4" stop-opacity=".55"/><stop offset="1" stop-color="#e7bd64" stop-opacity="0"/>
</radialGradient>
</defs>
<circle cx="1200" cy="400" r="210" fill="url(#c)"/>
<g stroke="url(#g)" stroke-linecap="round">
${paths.join('\n')}
</g>
<g fill="#f7e6c4">
${beads.join('\n')}
</g>
</svg>
`;
}

const spokes = (w) => `<g stroke-width="${w}" stroke-linecap="round"><line x1="20" y1="5" x2="20" y2="15"/><line x1="20" y1="25" x2="20" y2="35"/><line x1="7" y1="12.5" x2="15.7" y2="17.5"/><line x1="24.3" y1="22.5" x2="33" y2="27.5"/><line x1="7" y1="27.5" x2="15.7" y2="22.5"/><line x1="24.3" y1="17.5" x2="33" y2="12.5"/></g>`;

const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="Neural Work">
<rect width="64" height="64" rx="14" fill="#0e0904"/>
<g transform="translate(8 8) scale(1.2)" stroke="#f5f4f7">${spokes(3)}</g>
<circle cx="32" cy="32" r="5.6" fill="#e7bd64"/>
</svg>
`;
const mark = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" role="img" aria-label="Neural Work mark">
<g stroke="currentColor">${spokes(3)}</g>
<circle cx="20" cy="20" r="4.4" fill="#e7bd64"/>
</svg>
`;

write('assets/img/fan.svg', fanSvg());
write('assets/img/favicon.svg', favicon);
write('assets/img/mark.svg', mark);

/* ------------------------------------------------------- inline diagrams */

const glyphs = {
  1: `<svg class="glyph" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><path class="g-dim" d="M11 32C27 32 29 12 52 12"/><path class="g-dim" d="M11 32C27 32 29 52 52 52"/><path d="M11 32H50"/><circle class="g-dim" cx="55" cy="12" r="3"/><circle class="g-dim" cx="55" cy="52" r="3"/><circle class="g-node" cx="54" cy="32" r="4.5"/><circle cx="8" cy="32" r="3"/></svg>`,
  2: `<svg class="glyph" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><path d="M52 32a20 20 0 1 1-6.6-14.8"/><path d="M46.5 8.5V18H37"/><path class="g-dim" d="M32 20v5M32 39v5M20 32h5M39 32h5"/><circle class="g-node" cx="32" cy="32" r="4.5"/></svg>`,
  3: `<svg class="glyph" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><path d="M32 12 54 23 32 34 10 23Z"/><path class="g-dim" d="M10 32 32 43 54 32"/><path class="g-dim" d="M10 41 32 52 54 41"/><circle class="g-node" cx="32" cy="23" r="4"/></svg>`
};

function signalPath() {
  const fibres = [];
  for (let k = -4; k <= 4; k++) {
    const y = 100 + k * 20;
    fibres.push(`<path class="sp-fibre${k === 0 ? ' is-core' : ''}" d="M40 100C150 100 170 ${y} 270 ${y}L730 ${y}C830 ${y} 850 100 960 100"/>`);
  }
  const gates = [270, 500, 730].map((x) => `<line class="sp-gate" x1="${x}" y1="6" x2="${x}" y2="194"/>`);
  const stops = ['First question', 'Strategy', 'Prototype', 'Build', 'First users'];
  return `<figure class="signal-path" role="img" aria-label="Diagram: a first question passes through strategy, prototype and build, and arrives at first users." data-reveal>
          <svg viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true" focusable="false">${gates.join('')}${fibres.join('')}</svg>
          <i class="sp-pulse" aria-hidden="true"></i>
          ${stops.map((s, i) => `<span class="sp-stop${i === 0 || i === 4 ? ' is-end' : ''}"><span>${s}</span></span>`).join('\n          ')}
        </figure>`;
}

function lattice() {
  const xs = [44, 188, 332, 476], counts = [3, 5, 5, 2], caps = ['User', 'Product', 'System', 'Outcome'];
  const layers = counts.map((c, l) => Array.from({ length: c }, (_, i) => ({ x: xs[l], y: n(36 + (264 * (i + 0.5)) / c) })));
  const on = new Set(['0:1', '1:1', '1:3', '2:2', '3:0']);
  const onLinks = new Set(['0:1>1:1', '0:1>1:3', '1:1>2:2', '1:3>2:2', '2:2>3:0']);
  const links = [], hot = [], nodes = [];
  for (let l = 0; l < 3; l++) {
    layers[l].forEach((a, i) => layers[l + 1].forEach((b, j) => {
      const line = `x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}"/>`;
      if (onLinks.has(`${l}:${i}>${l + 1}:${j}`)) hot.push(`<line class="lt-link is-on" ${line}`);
      else links.push(`<line class="lt-link" ${line}`);
    }));
  }
  layers.forEach((layer, l) => layer.forEach((p, i) => {
    const active = on.has(`${l}:${i}`);
    if (active) nodes.push(`<circle class="lt-halo" cx="${p.x}" cy="${p.y}" r="12"/>`);
    nodes.push(`<circle class="lt-node${active ? ' is-on' : ''}" cx="${p.x}" cy="${p.y}" r="${active ? 5.5 : 4.5}"/>`);
  }));
  const text = caps.map((c, l) => `<text class="lt-cap" x="${xs[l]}" y="372" text-anchor="middle">${c}</text>`);
  return `<svg class="lattice" viewBox="0 0 520 400" role="img" aria-label="Diagram: user needs flow through product and system decisions to one outcome." data-reveal>${links.join('')}${hot.join('')}${nodes.join('')}${text.join('')}</svg>`;
}

/* marker helpers: replace an existing block or insert a new one */
function block(html, id, content, insert) {
  const open = `<!-- g:${id} -->`, close = `<!-- /g:${id} -->`;
  const wrapped = `${open}${content}${close}`;
  const i = html.indexOf(open);
  if (i !== -1) return html.slice(0, i) + wrapped + html.slice(html.indexOf(close, i) + close.length);
  const out = insert(html, wrapped);
  if (out === html) throw new Error(`could not place graphic "${id}"`);
  return out;
}
const before = (needle) => (html, w) => html.replace(needle, `${w}\n        ${needle}`);

/* ----------------------------------------------------------------- pages */

const products = {
  Writed: 'writed', ReadHere: 'readhere', ApplyHere: 'applyhere', TapBase: 'tapbase',
  'Offline File Converter': 'offlinefileconverter', QuickGCal: 'quickgcal',
  DyslexiaReader: 'dyslexiareader', WorkFromAnywhere: 'workfromanywhere'
};
function linkProducts(html) {
  for (const [name, slug] of Object.entries(products)) {
    html = html.replace(
      new RegExp(`(<div class="product-meta">\\s*)<h3>${name}</h3>`, 'g'),
      `$1<h3><a class="product-link" href="${SITE}/${slug}/">${name}<span aria-hidden="true">↗</span></a></h3>`
    );
  }
  return html;
}

const meta = {
  'index.html': {
    title: 'Neural Work — AI product studio: strategy, design, build',
    desc: 'Neural Work is a small, senior AI product studio. We take founders from first question to a shipped product: strategy, product design and engineering.'
  },
  'services.html': { title: 'AI strategy, prototype sprints and builds | Neural Work', crumb: 'Services' },
  'products.html': {
    title: 'Products — focused tools we design and ship | Neural Work', crumb: 'Products',
    desc: 'Eight focused products designed and built by Neural Work, including Writed, ReadHere, ApplyHere, TapBase, QuickGCal and DyslexiaReader.'
  },
  'insights.html': { title: 'Insights — notes on building AI products | Neural Work', crumb: 'Insights' },
  'about.html': {
    crumb: 'About',
    desc: 'Neural Work is a small, senior AI product studio working worldwide on strategy, design and engineering. Our own products keep our judgment honest.'
  },
  'contact.html': {
    crumb: 'Start a project',
    desc: 'Tell Neural Work what you are building. Share a short brief and get a useful first response. Nothing is sent from this page; you control your draft.'
  },
  'privacy.html': { crumb: 'Privacy' },
  '404.html': {},
  'insights/validate-ai-product-idea.html': { title: 'Validate an AI product before building it | Neural Work', article: true },
  'insights/prototype-to-production.html': { article: true },
  'insights/rag-agents-workflows.html': { title: 'RAG, agents or workflows: how to choose | Neural Work', article: true }
};

const text = (s) => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&#39;|&rsquo;/g, "'").replace(/\s+/g, ' ').trim();
const org = { '@id': `${SITE}/#organization` };

function faqEntity(html) {
  const items = [...html.matchAll(/<details class="faq"[^>]*>\s*<summary>([\s\S]*?)<span class="faq-icon"[\s\S]*?<\/summary>\s*<p>([\s\S]*?)<\/p>/g)];
  if (!items.length) return null;
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((m) => ({ '@type': 'Question', name: text(m[1]), acceptedAnswer: { '@type': 'Answer', text: text(m[2]) } }))
  };
}

function structuredData(file, html, info) {
  const graph = [];
  const url = `${SITE}/${file === 'index.html' ? '' : file}`;
  if (file === 'index.html') {
    graph.push({
      '@type': 'Organization', ...org, name: 'Neural Work', url: `${SITE}/`,
      logo: `${SITE}/assets/img/favicon.svg`,
      description: 'A small, senior AI product studio working on strategy, product design and engineering for AI products.',
      areaServed: 'Worldwide',
      sameAs: ['https://www.linkedin.com/company/neuralworknet'],
      knowsAbout: ['AI product strategy', 'AI product design', 'AI engineering', 'Prototyping', 'Retrieval-augmented generation', 'AI agents']
    });
    graph.push({ '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: 'Neural Work', publisher: org, inLanguage: 'en' });
  }
  if (file === 'services.html') {
    for (const [id, name] of [['strategy', 'AI product strategy'], ['prototype', 'Prototype sprint'], ['build', 'AI product build']]) {
      const m = html.match(new RegExp(`<article class="engagement" id="${id}"[\\s\\S]*?<div class="engagement-main">\\s*<p>([\\s\\S]*?)</p>`));
      graph.push({ '@type': 'Service', '@id': `${url}#${id}`, name, serviceType: name, description: m ? text(m[1]) : name, provider: org, areaServed: 'Worldwide', url: `${url}#${id}` });
    }
  }
  if (file === 'index.html' || file === 'services.html') {
    const faq = faqEntity(html);
    if (faq) graph.push(faq);
  }
  const trail = [];
  if (info.crumb) trail.push([info.crumb, url]);
  if (info.article) {
    const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
    trail.push(['Insights', `${SITE}/insights.html`], [h1 ? text(h1[1]) : 'Note', url]);
  }
  if (trail.length) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [['Home', `${SITE}/`], ...trail].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item }))
    });
  }
  if (!graph.length) return html;
  const tag = `<script type="application/ld+json">\n${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2)}\n  </script>`;
  html = html.replace(/\s*<script type="application\/ld\+json">(?:(?!<\/script>)[\s\S])*"ProfessionalService"[\s\S]*?<\/script>/, '');
  return block(html, 'ld', tag, (h, w) => h.replace('</head>', `  ${w}\n</head>`));
}

const report = [];
for (const [file, info] of Object.entries(meta)) {
  let html = read(file);

  html = html.replace(/<meta name="theme-color" content="[^"]*">/, '<meta name="theme-color" content="#0e0904">');
  if (info.title) html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${info.title}</title>`);
  if (info.desc) html = html.replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${info.desc}">`);

  if (file === 'index.html') {
    html = block(html, 'signal', signalPath(), before('<div class="statement-foot" data-reveal>'));
    html = block(html, 'motion', '<button class="motion-toggle" type="button" data-motion-toggle aria-pressed="false" hidden>Pause motion</button>',
      (h, w) => h.replace(/(<div class="hero-meta" data-reveal>[\s\S]*?)(\n\s*<\/div>)/, `$1\n          ${w}$2`));
    for (const i of [1, 2, 3]) {
      html = block(html, `glyph${i}`, glyphs[i], (h, w) => h.replace(
        `<span class="service-num mono">0${i}</span>`,
        `<div class="service-mark">${w}<span class="service-num mono">0${i}</span></div>`));
    }
  }
  if (file === 'services.html') {
    for (const i of [1, 2, 3]) {
      html = block(html, `glyph${i}`, glyphs[i], (h, w) => h.replace(`<span class="engagement-num">0${i}</span>`, `${w}\n              <span class="engagement-num">0${i}</span>`));
    }
  }
  if (file === 'index.html' || file === 'about.html') {
    html = block(html, 'lattice', lattice(), (h, w) => h.replace(/(<div class="principles-head">[\s\S]*?)(\n\s*<\/div>)/, `$1\n          ${w}$2`));
  }
  if (file === 'index.html' || file === 'products.html') html = linkProducts(html);

  html = structuredData(file, html, info);
  write(file, html);

  const t = html.match(/<title>([\s\S]*?)<\/title>/)[1];
  const d = (html.match(/<meta name="description" content="([^"]*)">/) || [, ''])[1];
  report.push(`${String(t.length).padStart(3)} title · ${String(d.length).padStart(3)} desc · ${file}`);
}
console.log(report.join('\n'));
