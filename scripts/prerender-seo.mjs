import fs from 'fs';
import path from 'path';

const SITE_URL = 'https://bizforgex.bhashaai.in';
const DIST_DIR = path.resolve('dist');
const SOURCE_DATA = fs.readFileSync(path.resolve('src/data/stateComplianceData.ts'), 'utf8');

// Extract state blocks cleanly from stateComplianceData.ts using balanced matching on key properties
function parseStates() {
  const states = [];
  const stateSection = SOURCE_DATA.split('export const PAN_INDIA_SERVICES_MATRIX')[0];
  const blockRegex = /\{\s*code:\s*'([^']+)'[\s\S]*?slug:\s*'([^']+)'[\s\S]*?name:\s*'([^']+)'[\s\S]*?type:\s*'([^']+)'[\s\S]*?capital:\s*'([^']+)'[\s\S]*?rocBench:\s*'([^']+)'[\s\S]*?electricalBoard:\s*'([^']+)'[\s\S]*?keyIndustrialHubs:\s*\[([^\]]+)\][\s\S]*?stampDutyNote:\s*'([^']+)'/g;

  let match;
  while ((match = blockRegex.exec(stateSection)) !== null) {
    states.push({
      code: match[1],
      slug: match[2],
      name: match[3],
      type: match[4],
      capital: match[5],
      rocBench: match[6],
      electricalBoard: match[7],
      hubs: match[8].split(',').map((s) => s.trim().replace(/^'|'$/g, '')),
      stampDutyNote: match[9]
    });
  }
  return states;
}

function escapeAttr(str) {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function buildRouteHtml(baseHtml, { title, description, keywords, canonicalUrl, heading, subheading, extraJsonLd, fallbackHtml }) {
  let html = baseHtml;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(title)}</title>`);
  html = html.replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${escapeAttr(description)}" />`);
  html = html.replace(/<meta name="keywords" content="[^"]*"\s*\/>/, `<meta name="keywords" content="${escapeAttr(keywords)}" />`);
  html = html.replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${escapeAttr(canonicalUrl)}" />`);
  html = html.replace(/<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${escapeAttr(canonicalUrl)}" />`);
  html = html.replace(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${escapeAttr(title)}" />`);
  html = html.replace(/<meta property="og:description" content="[^"]*"\s*\/>/, `<meta property="og:description" content="${escapeAttr(description)}" />`);
  html = html.replace(/<meta name="twitter:title" content="[^"]*"\s*\/>/, `<meta name="twitter:title" content="${escapeAttr(title)}" />`);
  html = html.replace(/<meta name="twitter:description" content="[^"]*"\s*\/>/, `<meta name="twitter:description" content="${escapeAttr(description)}" />`);

  if (extraJsonLd) {
    html = html.replace('</head>', `    <script type="application/ld+json">${JSON.stringify(extraJsonLd)}</script>\n  </head>`);
  }

  const ssrSnippet = `<div id="root"><main style="max-width:960px;margin:40px auto;padding:20px;font-family:sans-serif"><h1>${escapeAttr(heading)}</h1><p>${escapeAttr(subheading)}</p>${fallbackHtml}</main></div>`;
  html = html.replace('<div id="root"></div>', ssrSnippet);
  return html;
}

const baseHtml = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf8');
const states = parseStates();

if (states.length === 0) {
  throw new Error('Failed to parse states from src/data/stateComplianceData.ts');
}

const today = '2026-11-28';
const sitemapUrls = [
  { loc: `${SITE_URL}/`, priority: '1.0', changefreq: 'daily' }
];

for (const st of states) {
  const isPriorityState = ['OD', 'WB', 'MH', 'DL', 'KA', 'TG', 'TN', 'GJ', 'UP'].includes(st.code);
  const priority = isPriorityState ? '0.9' : '0.8';

  // 1. General State Compliance Landing Page: /states/<slug>/
  const statePath = `states/${st.slug}`;
  const stateUrl = `${SITE_URL}/${statePath}`;
  const stateDir = path.join(DIST_DIR, statePath);
  fs.mkdirSync(stateDir, { recursive: true });

  const stateTitle = `Company Registration, GST, FSSAI & Licensing in ${st.name} (${st.rocBench}) | Bizforgex`;
  const stateDesc = `Register your Private Limited Company, LLP, GST, Trademark, FSSAI & Electrical Contractor License in ${st.name} (${st.hubs.slice(0, 4).join(', ')}). Handled via ${st.rocBench} & ${st.electricalBoard}.`;
  const stateKeywords = `company registration ${st.name.toLowerCase()}, ${st.hubs[0].toLowerCase()} company registration, ${st.rocBench.toLowerCase()}, electrical license ${st.name.toLowerCase()}, gst registration ${st.name.toLowerCase()}, fssai license ${st.name.toLowerCase()}, bizforgex ${st.name.toLowerCase()}`;

  const stateSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: `${st.name} Compliance Hub`, item: stateUrl }
    ]
  };

  const stateHtml = buildRouteHtml(baseHtml, {
    title: stateTitle,
    description: stateDesc,
    keywords: stateKeywords,
    canonicalUrl: stateUrl,
    heading: `Corporate Registration & Compliance Services in ${st.name}`,
    subheading: stateDesc,
    extraJsonLd: stateSchema,
    fallbackHtml: `<p>ROC Jurisdiction: ${escapeAttr(st.rocBench)} | Electrical Board: ${escapeAttr(st.electricalBoard)} | Major Hubs: ${escapeAttr(st.hubs.join(', '))}</p><p>${escapeAttr(st.stampDutyNote)}</p>`
  });
  fs.writeFileSync(path.join(stateDir, 'index.html'), stateHtml, 'utf8');
  sitemapUrls.push({ loc: stateUrl, priority, changefreq: 'weekly' });

  // 2. Electrical Contractor License State Page: /electrical-contractor-license/<slug>/
  const elecPath = `electrical-contractor-license/${st.slug}`;
  const elecUrl = `${SITE_URL}/${elecPath}`;
  const elecDir = path.join(DIST_DIR, elecPath);
  fs.mkdirSync(elecDir, { recursive: true });

  const elecTitle = `${st.name} Electrical Contractor License (${st.electricalBoard}) | Fees & Documents | Bizforgex`;
  const elecDesc = `Apply online for Class MV, HT & EHT Electrical Contractor License in ${st.name} under ${st.electricalBoard}. Complete supervisor SCC mapping, instrument calibration & filing support across ${st.hubs.slice(0, 4).join(', ')}.`;
  const elecKeywords = `electrical license ${st.name.toLowerCase()}, electrical contractor license ${st.name.toLowerCase()}, ${st.electricalBoard.toLowerCase()}, electrical supervisor certificate ${st.name.toLowerCase()}, ht electrical contractor license ${st.name.toLowerCase()}`;

  const elecFaqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: `Who issues the Electrical Contractor License in ${st.name}?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `In ${st.name}, electrical contractor licenses and supervisor permits are issued and regulated by ${st.electricalBoard}.`
        }
      },
      {
        '@type': 'Question',
        name: `What documents are required for an Electrical Contractor License in ${st.name}?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Required documents include firm registration proof, PAN & GST registration, valid Supervisor Competency Certificate (SCC) & wireman permits, employment undertakings, Megger & Earth Tester calibration certificates, and bank solvency proof.'
        }
      }
    ]
  };

  const elecHtml = buildRouteHtml(baseHtml, {
    title: elecTitle,
    description: elecDesc,
    keywords: elecKeywords,
    canonicalUrl: elecUrl,
    heading: `${st.name} Electrical Contractor License (Class MV, HT & EHT)`,
    subheading: elecDesc,
    extraJsonLd: elecFaqSchema,
    fallbackHtml: `<p>Issuing Authority: ${escapeAttr(st.electricalBoard)} | Service Areas: ${escapeAttr(st.hubs.join(', '))}</p>`
  });
  fs.writeFileSync(path.join(elecDir, 'index.html'), elecHtml, 'utf8');
  sitemapUrls.push({ loc: elecUrl, priority, changefreq: 'weekly' });
}

// Pre-render Employee Training Academy portal (/academy/)
const academyDir = path.join(DIST_DIR, 'academy');
fs.mkdirSync(academyDir, { recursive: true });
const academyUrl = `${SITE_URL}/academy`;
const academyHtml = buildRouteHtml(baseHtml, {
  title: 'Bizforgex Employee Training Academy & Compliance Portal Simulators (80h)',
  description: 'Internal 10-Day Operations Bootcamp (3h Theory + 5h Hands-On Simulators daily) covering MCA SPICe+, LLP Form 3, Odisha ELBO & West Bengal Electrical Licenses, GST REG-01, Trademark, ISO (9001/14001/27001/45001), BIS, FSSAI & ROC.',
  keywords: 'bizforgex training academy, compliance training simulators, mca v3 training, electrical contractor license sop, iso 9001 audit training',
  canonicalUrl: academyUrl,
  heading: 'Bizforgex Compliance Training Center & Interactive Simulators',
  subheading: '10-Day Operations Academy for new joinees: 3 hours theory + 5 hours hands-on dummy portal simulators every day.',
  extraJsonLd: null,
  fallbackHtml: '<p>Employee Access Gate &amp; 10-Day Interactive Operations Bootcamp.</p>'
});
fs.writeFileSync(path.join(academyDir, 'index.html'), academyHtml, 'utf8');
sitemapUrls.push({ loc: academyUrl, priority: '0.7', changefreq: 'weekly' });

// Generate comprehensive sitemap.xml directly into dist/
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8');
console.log(`Pre-rendered ${states.length * 2} clean state & electrical SEO routes and wrote ${sitemapUrls.length} URLs to dist/sitemap.xml`);
