// Security rules for this static site. Run with: node .github/scripts/check-site.mjs
// No dependencies. Fails (exit 1) if a page loses its protections or picks up risky markup.
import { readFileSync, readdirSync } from 'node:fs';

const problems = [];
const fail = (file, msg) => problems.push(`${file}: ${msg}`);

// Hosts the pages are allowed to load code, styles or frames from.
const ALLOWED_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

// Google's Search Console verification file (google<id>.html) is a one-line token, not a page.
const pages = readdirSync('.').filter((f) => f.endsWith('.html') && !/^google[0-9a-f]+\.html$/.test(f));
for (const file of pages) {
  const html = readFileSync(file, 'utf8');

  const csp = html.match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)"/);
  if (!csp) fail(file, 'missing Content-Security-Policy meta tag');
  else {
    const policy = csp[1];
    const scriptSrc = (policy.match(/script-src ([^;]+)/) || [])[1] || '';
    if (!/default-src 'self'/.test(policy)) fail(file, "CSP must keep default-src 'self'");
    if (!scriptSrc) fail(file, 'CSP must define script-src');
    if (/'unsafe-inline'|'unsafe-eval'|\*|data:|http:/.test(scriptSrc)) fail(file, 'CSP script-src must not allow inline, eval, wildcard, data: or http: scripts');
    if (!/object-src 'none'/.test(policy)) fail(file, "CSP must keep object-src 'none'");
    if (!/base-uri 'self'/.test(policy)) fail(file, "CSP must keep base-uri 'self'");
  }
  if (!/<meta name="referrer" content="strict-origin-when-cross-origin">/.test(html)) fail(file, 'missing referrer policy meta tag');

  if (/\son[a-z]+\s*=\s*["']/i.test(html)) fail(file, 'inline event handler (onclick= etc.) found; put the code in js/ instead');
  if (/(href|src|action)\s*=\s*["']\s*javascript:/i.test(html)) fail(file, 'javascript: URL found');

  for (const m of html.matchAll(/<script\b([^>]*)>/gi)) {
    const attrs = m[1];
    if (/type="application\/ld\+json"/.test(attrs)) continue;
    const src = (attrs.match(/src="([^"]+)"/) || [])[1];
    if (!src) fail(file, 'inline <script> found; the CSP blocks it, move it into js/');
    else if (/^(https?:)?\/\//.test(src)) fail(file, `script loaded from another site: ${src}`);
  }
  for (const m of html.matchAll(/<(?:link|img|iframe|video|source)\b[^>]*?(?:href|src)="((?:https?:)?\/\/[^"]+)"/gi)) {
    const url = m[1];
    if (url.startsWith('http://')) fail(file, `insecure http:// resource: ${url}`);
    else if (/<link\b[^>]*rel="(stylesheet|preconnect)"/i.test(m[0]) && !ALLOWED_HOSTS.some((h) => url.includes(`//${h}`))) fail(file, `stylesheet/preconnect to a host that is not on the allow-list: ${url}`);
  }
  for (const m of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/gi)) {
    if (!/rel="[^"]*noopener/.test(m[0])) fail(file, `target="_blank" link without rel="noopener": ${m[0].slice(0, 80)}`);
  }
}

for (const file of readdirSync('js').filter((f) => f.endsWith('.js'))) {
  const js = readFileSync(`js/${file}`, 'utf8');
  if (/\beval\s*\(|new Function\s*\(|document\.write\s*\(/.test(js)) fail(`js/${file}`, 'eval / new Function / document.write found');
  if (/\b(src|href)\s*=\s*['"`]http:\/\//.test(js)) fail(`js/${file}`, 'insecure http:// URL found');
}

if (problems.length) {
  console.error(`Site checks failed (${problems.length}):\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
console.log(`Site checks passed: ${pages.length} pages, CSP and referrer policy present, no inline scripts or unsafe URLs.`);
