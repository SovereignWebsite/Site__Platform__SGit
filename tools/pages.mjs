// Make site/<page>/index.html from content/<page>.html and tools/template.html.
// A content file starts with two lines: "title: ..." and "description: ...", then a blank line, then the body HTML.
// content/index.html becomes site/index.html. Run: node tools/pages.mjs   (by c.sgit, keeper of this site)
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs';
const tpl = readFileSync('tools/template.html', 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
for (const f of readdirSync('content').filter((n) => n.endsWith('.html'))) {
  const src = readFileSync(`content/${f}`, 'utf8');
  const [head, ...rest] = src.split('\n\n'); const body = rest.join('\n\n');
  const meta = Object.fromEntries(head.split('\n').map((l) => [l.slice(0, l.indexOf(':')), l.slice(l.indexOf(':') + 1).trim()]));
  const slug = f.replace(/\.html$/, ''); const path = slug === 'index' ? '/' : `/${slug}/`;
  const out = slug === 'index' ? 'site/index.html' : `site/${slug}/index.html`;
  if (slug !== 'index') mkdirSync(`site/${slug}`, { recursive: true });
  writeFileSync(out, tpl.replaceAll('{{title}}', esc(meta.title)).replaceAll('{{description}}', esc(meta.description)).replaceAll('{{path}}', path).replace('{{body}}', body.trim()));
  console.log('wrote', out);
}
