# Commandes (pnpm uniquement)
- `pnpm install --frozen-lockfile` : installer (npm ci échoue)
- `pnpm dev` : serveur de dev ; `pnpm build` : build
- `pnpm test` : tests une fois ; `pnpm test:watch` : en continu
- `pnpm lint` : ESLint (jsx-a11y)
- `pnpm test:e2e` : scan axe de chaque page du menu, puis des états ouverts (modale, menus, popover, accordéons, toasts, erreurs), dans Chromium (Playwright, `e2e/`). Lance `pnpm dev` si aucun serveur ne tourne ; en CI, contre `pnpm build` + `pnpm start`.
- `pnpm lighthouse` (`--desktop` pour le bureau) : audit Lighthouse de chaque page du menu contre un serveur déjà lancé (`pnpm build` puis `pnpm start`). Tableau Markdown dans `lighthouse-report/` (ignoré par git). Les scores varient de quelques points d'un lancement à l'autre.
