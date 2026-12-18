# Structure
- `app/ui/components/<Composant>/` : composant + son `*.test.tsx` à côté. Quelques composants simples sont à plat dans `app/ui/components/`.
- `app/layout/` : Header, Navbar, SkipLink. Alias `@` = racine du repo.
- Config tests : `vitest.config.ts`, `vitest.setup.ts`. CI : `.github/workflows/test.yml`.
- Projet : bibliothèque de composants React accessibles (WCAG 2.2 / RGAA). Next.js 16, React 19, Tailwind 4, TypeScript, pnpm, Vitest + Testing Library + vitest-axe.
