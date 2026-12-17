// Audit Lighthouse de chaque page du menu, contre un serveur déjà lancé (build de production).
//
//   pnpm build && pnpm start         (autre terminal)
//   pnpm lighthouse                  mobile (réglage par défaut de Lighthouse, le plus strict)
//   pnpm lighthouse --desktop        bureau
//
// Variables : BASE_URL (défaut http://localhost:3000), CHROME_PATH (défaut : Chrome trouvé par Lighthouse).
// Écrit un tableau Markdown dans lighthouse-report/ (ignoré par git) et l'affiche.
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const LIGHTHOUSE = 'lighthouse@13.9.0'; // version figée : les scores changent d'une version à l'autre
const baseUrl = process.env.BASE_URL ?? 'http://localhost:3000';
const desktop = process.argv.includes('--desktop');
const outDir = 'lighthouse-report';
mkdirSync(outDir, { recursive: true });

// Pages = tous les href de app/layout/Navbar/nav-data.ts : une nouvelle page du menu est auditée d'office.
const navData = readFileSync('app/layout/Navbar/nav-data.ts', 'utf8');
const pages = [...navData.matchAll(/label:\s*'([^']+)',\s*href:\s*'([^']+)'/g)].map(([, label, href]) => ({ label, href }));
if (pages.length === 0) throw new Error('Aucune page trouvée dans nav-data.ts');

const categories = ['performance', 'accessibility', 'best-practices', 'seo'];
const rows = [];
for (const { label, href } of pages) {
  const file = `${outDir}/${desktop ? 'desktop' : 'mobile'}-${href.replace(/[^a-z0-9]+/gi, '_') || 'home'}.json`;
  const args = [
    'dlx', LIGHTHOUSE, `${baseUrl}${href}`,
    '--chrome-flags=--headless=new --no-sandbox',
    `--only-categories=${categories.join(',')}`,
    '--output=json', `--output-path=${file}`, '--quiet',
    ...(desktop ? ['--preset=desktop'] : []),
    ...(process.env.CHROME_PATH ? [`--chrome-path=${process.env.CHROME_PATH}`] : []),
  ];
  execFileSync('pnpm', args, { stdio: ['ignore', 'ignore', 'inherit'] });
  const report = JSON.parse(readFileSync(file, 'utf8'));
  const score = (c) => Math.round(report.categories[c].score * 100);
  const a = report.audits;
  rows.push({
    label, href,
    perf: score('performance'), a11y: score('accessibility'), bp: score('best-practices'), seo: score('seo'),
    lcp: a['largest-contentful-paint'].displayValue, tbt: a['total-blocking-time'].displayValue,
    cls: a['cumulative-layout-shift'].displayValue,
  });
  console.error(`${label.padEnd(22)} perf ${rows.at(-1).perf}  a11y ${rows.at(-1).a11y}  bp ${rows.at(-1).bp}  seo ${rows.at(-1).seo}`);
}

const md = [
  `# Lighthouse ${LIGHTHOUSE.split('@')[1]} — ${desktop ? 'bureau' : 'mobile'} — ${new Date().toISOString().slice(0, 10)}`,
  '',
  '| Page | Perf. | Access. | Bonnes prat. | SEO | LCP | TBT | CLS |',
  '| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |',
  ...rows.map((r) => `| ${r.label} (\`${r.href}\`) | ${r.perf} | ${r.a11y} | ${r.bp} | ${r.seo} | ${r.lcp} | ${r.tbt} | ${r.cls} |`),
  '',
].join('\n');
writeFileSync(`${outDir}/${desktop ? 'desktop' : 'mobile'}.md`, md);
console.log(md);
