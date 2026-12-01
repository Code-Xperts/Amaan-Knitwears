/**
 * Build-time SEO: injects metadata + Organization JSON-LD into index.html and
 * emits sitemap.xml / robots.txt, all derived from src/config/site.js.
 */
import * as site from './src/config/site.js';

const { company, contact, social } = site;

export const seo = {
  title: 'Amaan Knitwears | Textile Dyeing & Processing Solutions',
  description:
    'Amaan Knitwears provides professional textile dyeing and processing solutions focused on colour consistency, quality, and reliable manufacturing partnerships.',
  keywords: [
    'Textile Dyeing Company',
    'Yarn Dyeing',
    'Fabric Dyeing',
    'Textile Processing',
    'Industrial Textile Dyeing',
    'Textile Dyeing Pakistan',
    'Textile Manufacturing',
    'Custom Textile Dyeing',
  ],
  ogImage: '/og-image.png',
  themeColor: '#14283B',
};

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function organizationLd() {
  const url = company.siteUrl.replace(/\/$/, '');
  const a = contact.address;
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: company.name,
    url,
    logo: `${url}/brand/amaan-logo.svg`,
    description: company.description,
    email: contact.email,
    ...(contact.phoneHref && { telephone: contact.phoneHref }),
    address: {
      '@type': 'PostalAddress',
      ...(a.street && { streetAddress: a.street }),
      ...(a.city && { addressLocality: a.city }),
      ...(a.region && { addressRegion: a.region }),
      ...(a.postalCode && { postalCode: a.postalCode }),
      ...(a.country && { addressCountry: a.country }),
    },
    ...(company.foundedYear && { foundingDate: String(company.foundedYear) }),
    ...(social.linkedin && { sameAs: [social.linkedin] }),
    contactPoint: [
      { '@type': 'ContactPoint', contactType: 'sales', email: contact.email, ...(contact.phoneHref && { telephone: contact.phoneHref }), availableLanguage: ['English'] },
    ],
  };
  // Escape "<" so the JSON can never close the script tag
  return JSON.stringify(ld).replace(/</g, '\\u003c');
}

/** Walks the site config and collects every image that carries a credit. */
function collectCredits() {
  const seen = new Map();
  const walk = (v) => {
    if (!v || typeof v !== 'object') return;
    if (Array.isArray(v)) return v.forEach(walk);
    if (v.src && v.credit && !seen.has(v.src)) seen.set(v.src, v);
    Object.values(v).forEach(walk);
  };
  walk(site);
  return [...seen.values()];
}

function creditsPage() {
  const rows = collectCredits()
    .map((img) => {
      const c = img.credit;
      const by = c.author ? `${esc(c.author)} via ` : '';
      return `<li><img src="${esc(img.src.replace('-1600.webp', '-800.webp'))}" alt="" width="120" height="80" loading="lazy" /><div><p class="t">${esc(img.alt)}</p><p>${by}<a href="${esc(c.url)}" rel="noopener noreferrer">${esc(c.source)}</a> · <a href="${esc(c.licenseUrl)}" rel="noopener noreferrer">${esc(c.license)}</a>${c.changes ? ` · ${esc(c.changes)}` : ''}</p></div></li>`;
    })
    .join('\n        ');
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Image Credits | ${esc(company.name)}</title>
    <meta name="robots" content="noindex, follow" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="stylesheet" href="/legal.css" />
  </head>
  <body>
    <header><a href="/" class="brand"><img src="/brand/amaan-logo-light.svg" alt="${esc(company.name)}" height="52" /></a></header>
    <main>
      <a href="/" class="back">← Back to website</a>
      <h1>Image Credits</h1>
      <p>Some photographs on this website are licensed stock images used to represent textile dyeing and processing. They are not photographs of the ${esc(company.name)} facility. Machinery illustrations are original artwork.</p>
      <ul class="credits">
        ${rows}
      </ul>
    </main>
  </body>
</html>
`;
}

export function seoPlugin() {
  const url = company.siteUrl.replace(/\/$/, '');
  return {
    name: 'amaan-seo',
    transformIndexHtml(html) {
      const head = [
        `<title>${esc(seo.title)}</title>`,
        `<meta name="description" content="${esc(seo.description)}" />`,
        `<meta name="keywords" content="${esc(seo.keywords.join(', '))}" />`,
        `<link rel="canonical" href="${url}/" />`,
        `<meta name="theme-color" content="${seo.themeColor}" />`,
        `<meta property="og:type" content="website" />`,
        `<meta property="og:site_name" content="${esc(company.name)}" />`,
        `<meta property="og:title" content="${esc(seo.title)}" />`,
        `<meta property="og:description" content="${esc(seo.description)}" />`,
        `<meta property="og:url" content="${url}/" />`,
        `<meta property="og:image" content="${url}${seo.ogImage}" />`,
        `<meta property="og:image:width" content="1200" />`,
        `<meta property="og:image:height" content="630" />`,
        `<meta property="og:image:alt" content="${esc(company.name)}: ${esc(company.tagline)}" />`,
        `<meta property="og:locale" content="en_GB" />`,
        `<meta name="twitter:card" content="summary_large_image" />`,
        `<meta name="twitter:title" content="${esc(seo.title)}" />`,
        `<meta name="twitter:description" content="${esc(seo.description)}" />`,
        `<meta name="twitter:image" content="${url}${seo.ogImage}" />`,
        `<script type="application/ld+json">${organizationLd()}</script>`,
      ].join('\n    ');
      return html.replace('<!--SEO-->', head);
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'credits.html', source: creditsPage() });
      const today = new Date().toISOString().slice(0, 10);
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${url}/</loc><lastmod>${today}</lastmod><changefreq>monthly</changefreq><priority>1.0</priority></url>
  <url><loc>${url}/privacy.html</loc><lastmod>${today}</lastmod><changefreq>yearly</changefreq><priority>0.2</priority></url>
  <url><loc>${url}/terms.html</loc><lastmod>${today}</lastmod><changefreq>yearly</changefreq><priority>0.2</priority></url>
</urlset>
`,
      });
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${url}/sitemap.xml\n`,
      });
    },
  };
}
