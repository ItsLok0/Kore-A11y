import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// Scan axe des états que le scan « au chargement » (axe.spec.ts) ne voit pas :
// contenu ouvert, déplié ou affiché après une interaction. Mêmes règles que axe.spec.ts.
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];

async function expectNoViolations(page: Page) {
  const results = await new AxeBuilder({ page })
    .withTags(TAGS)
    // Indicateur du serveur de dev Next.js : absent en production
    .exclude('nextjs-portal')
    .analyze();
  const summary = results.violations.map(
    (v) => `${v.id} (${v.impact}) : ${v.nodes.length} élément(s), ex. ${v.nodes[0].target.join(' ')}`,
  );
  expect(summary).toEqual([]);
}

test('Modale simple ouverte', async ({ page }) => {
  await page.goto('/modal');
  await page.getByRole('button', { name: 'Ouvrir la modale' }).click();
  await expect(page.getByRole('dialog', { name: 'Titre de la modale' })).toBeVisible();
  await expectNoViolations(page);
});

test('Modale avec formulaire et description ouverte', async ({ page }) => {
  await page.goto('/modal');
  await page.getByRole('button', { name: 'Modifier le profil' }).click();
  await expect(page.getByRole('dialog', { name: 'Modifier le profil' })).toBeVisible();
  await expectNoViolations(page);
});

test('Navbar : sous-menu ouvert (desktop)', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');
  const nav = page.getByRole('navigation', { name: 'Navigation principale' }).first();
  for (const name of ['Atomes', 'Patterns ARIA', 'Global UI']) {
    const button = nav.getByRole('button', { name });
    await button.click();
    await expect(button).toHaveAttribute('aria-expanded', 'true');
    await expectNoViolations(page);
    await button.click(); // referme avant le suivant
  }
});

test('Navbar : menu mobile ouvert avec un sous-menu déplié', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Ouvrir le menu de navigation' }).click();
  await page.getByRole('button', { name: 'Atomes' }).last().click();
  await expect(page.getByRole('button', { name: 'Fermer le menu de navigation' })).toBeVisible();
  await expectNoViolations(page);
});

test('Popover isDialog ouvert', async ({ page }) => {
  await page.goto('/tooltip_&_popover');
  // Seul déclencheur `isDialog` « Supprimer » : il porte aria-haspopup="dialog"
  await page.locator('button[aria-haspopup="dialog"]', { hasText: 'Supprimer' }).click();
  await expect(page.getByRole('dialog', { name: 'Confirmer la suppression' })).toBeVisible();
  await expectNoViolations(page);
});

test('Accordéons : tous les panneaux dépliés', async ({ page }) => {
  await page.goto('/accordion');
  // Déplie tous les panneaux fermés et activables (un panneau désactivé ne s'ouvre pas)
  // Limité à <main> : la Navbar a aussi des boutons aria-expanded + aria-controls (sous-menus)
  const closed = page.locator(
    'main button[aria-expanded="false"][aria-controls]:not([disabled]):not([aria-disabled="true"])',
  );
  while ((await closed.count()) > 0) {
    const before = await closed.count();
    await closed.first().click();
    await expect(closed).toHaveCount(before - 1);
  }
  await expectNoViolations(page);
});

test('Toasts affichés (succès, erreur, action)', async ({ page }) => {
  await page.goto('/toast');
  await page.getByRole('button', { name: 'Succès', exact: true }).click();
  await page.getByRole('button', { name: 'Erreur', exact: true }).click();
  await page.getByRole('button', { name: 'Supprimer Rapport mensuel.pdf' }).click();
  await expect(page.getByRole('button', { name: 'Annuler' })).toBeVisible();
  await expectNoViolations(page);
});

test('Select en erreur, et champs Input en erreur', async ({ page }) => {
  await page.goto('/select');
  // `p[role="alert"]` : exclut la région live globale `#announcer-assertive`, toujours présente mais vide
  await expect(page.locator('p[role="alert"]').first()).toBeVisible();
  await expectNoViolations(page);
  await page.goto('/input');
  await expect(page.locator('p[role="alert"]').first()).toBeVisible();
  await expectNoViolations(page);
});
