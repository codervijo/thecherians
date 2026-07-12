// src/__tests__/seo.test.js
// Technical-SEO regression check for Astro. Reads src/pages/index.astro,
// strips frontmatter, asserts the v3.B SEO baseline tags remain.

import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const raw = readFileSync(join(process.cwd(), 'src', 'pages', 'index.astro'), 'utf8');
// Strip frontmatter (between leading `---` markers) so we just check the HTML body.
const html = raw.replace(/^---[\s\S]*?---\n/, '');

describe('SEO baseline (src/pages/index.astro)', () => {
  it('has a <title>', () => {
    expect(html).toMatch(/<title>/);
  });

  it('has <meta name="description">', () => {
    expect(html).toMatch(/<meta\s+name="description"/);
  });

  it('has <link rel="canonical">', () => {
    expect(html).toMatch(/<link\s+rel="canonical"/);
  });

  it('has Open Graph tags', () => {
    expect(html).toMatch(/property="og:title"/);
    expect(html).toMatch(/property="og:url"/);
  });

  it('has Twitter card meta', () => {
    expect(html).toMatch(/name="twitter:card"/);
  });

  it('has favicon link', () => {
    expect(html).toMatch(/<link\s+rel="icon"[^>]*href="\/favicon\.svg"/);
  });

  it('has JSON-LD Organization + WebSite', () => {
    expect(html).toMatch(/application\/ld\+json/);
    expect(html).toMatch(/"@type":\s*"Organization"/);
    expect(html).toMatch(/"@type":\s*"WebSite"/);
  });
});

// Dark project — this site must stay out of search entirely. The <meta> tag
// covers HTML pages; the X-Robots-Tag header in public/_headers covers every
// other response (assets, JSON, SPA-fallback routes). Guard both against drift.
describe('dark-project noindex (must not regress)', () => {
  it('index.astro has <meta name="robots" content="noindex...">', () => {
    expect(html).toMatch(/<meta\s+name="robots"\s+content="noindex/);
  });

  it('public/_headers sends X-Robots-Tag: noindex on the /* block', () => {
    const headers = readFileSync(join(process.cwd(), 'public', '_headers'), 'utf8');
    const globalBlock = headers.split(/^\/\*\s*$/m)[1] ?? '';
    expect(globalBlock).toMatch(/^\s*X-Robots-Tag:\s*noindex/m);
  });
});
