# Pages de démo : même style partout (règle importante)
- Toute nouvelle page de démo (`app/(components)/<composant>/page.tsx`) reprend exactement la structure et les classes des pages existantes. Partir d'une page existante (ex. `statusIndicator`, `modal`), pas d'une mise en page inventée.
- Structure : en-tête centré (`Heading as="h1"` + `Text variant="lead" className="font-bold text-primary"`) ; sections `flex flex-col gap-8 border-b pb-12` avec titre h2 + `Text variant="small"` ; fiche `A11yReference` en dernier.
- Conteneur de démo : `rounded-3xl border border-border-subtle bg-bg-subtle/30 p-6 sm:p-8`. Cartes : `rounded-2xl border border-border-subtle bg-bg-surface p-6`, intitulé `Text variant="caption" className="font-bold text-text-muted"`, note `Text variant="small" className="text-text-muted"`.
- Pas de nouvelle couleur de fond, bordure ou forme propre à une page.
- Avant d'ouvrir la PR : capture de la nouvelle page à côté d'une page existante, comparée visuellement ; mentionner la comparaison dans la description de la PR.
