import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { LINKS } from '../app/layout/Navbar/nav-data';

// Toutes les pages du menu : une nouvelle page de démo est scannée dès qu'elle y est ajoutée.
const pages: { label: string; href: string }[] = LINKS.flatMap((item) =>
  item.children ?? (item.href ? [{ label: item.label, href: item.href }] : []),
);

// Mêmes règles que les vérifications manuelles des chantiers précédents.
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];

for (const { label, href } of pages) {
  test(`${label} (${href}) : aucune violation axe`, async ({ page }) => {
    await page.goto(href);
    await expect(page.locator('h1')).toBeVisible();

    const results = await new AxeBuilder({ page })
      .withTags(TAGS)
      // Indicateur du serveur de dev Next.js : absent en production
      .exclude('nextjs-portal')
      .analyze();

    // Message lisible en cas d'échec : règle, nombre d'éléments, premier sélecteur
    const summary = results.violations.map(
      (v) => `${v.id} (${v.impact}) : ${v.nodes.length} élément(s), ex. ${v.nodes[0].target.join(' ')}`,
    );
    expect(summary).toEqual([]);
  });
}
