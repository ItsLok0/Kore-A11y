import { test, expect } from '@playwright/test';
import { LINKS } from '../app/layout/Navbar/nav-data';

const pages: { label: string; href: string }[] = LINKS.flatMap((item) =>
  item.children ?? (item.href ? [{ label: item.label, href: item.href }] : []),
);

// Format mobile : c'est là que Lighthouse avait mesuré le décalage (CLS 0,074 sur Tooltip & Popover).
test.use({ viewport: { width: 412, height: 823 } });

// Seuil volontairement bas : « bon » selon Google = 0,1, mais le site est à ~0 ;
// un seuil de 0,1 laisserait passer une régression visible.
const MAX_CLS = 0.01;

for (const { label, href } of pages) {
  test(`${label} (${href}) : pas de décalage de mise en page au chargement`, async ({ page }) => {
    // Observer installé avant tout script de la page, sinon les premiers décalages sont ratés.
    await page.addInitScript(() => {
      const w = window as unknown as { __cls: number };
      w.__cls = 0;
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries() as (PerformanceEntry & {
          value: number;
          hadRecentInput: boolean;
        })[]) {
          if (!entry.hadRecentInput) w.__cls += entry.value;
        }
      }).observe({ type: 'layout-shift', buffered: true });
    });

    await page.goto(href, { waitUntil: 'load' });
    await expect(page.locator('h1')).toBeVisible();
    await page.waitForTimeout(1000); // laisse l'hydratation et les polices finir

    const cls = await page.evaluate(() => (window as unknown as { __cls: number }).__cls);
    expect(cls).toBeLessThan(MAX_CLS);
  });
}
