# Git et pull requests
## Git
- Toujours travailler sur une branche (`feat/...`, `fix/...`, `docs/...`) et ouvrir une PR vers `main`. Ne jamais pousser sur `main`. Le propriétaire fusionne lui-même.
- Ne rien affirmer sans l'avoir vérifié (commande lancée, résultat lu).

## PR petites et faciles à relire (règle importante)
- Une PR = un seul sujet. Si une demande en contient plusieurs, la découper en plusieurs PR.
- Cible : moins de 10 fichiers et environ 200 lignes modifiées. Au-delà, proposer un découpage avant de continuer.
- Ne jamais mélanger dans une même PR : refactor, correction de bug, nouvelle fonctionnalité, mise en forme. Pas de reformatage de fichiers non concernés.
- Un commit par étape logique, avec un message clair (ex. `fix(a11y): ...`, `test: ...`, `docs: ...`).
- Description de PR courte, toujours avec : ce qui change, pourquoi, comment le vérifier (commandes lancées et résultat), ce qui n'est pas inclus.
- Avant d'ouvrir la PR : `pnpm lint` et `pnpm test` verts, et relire le diff soi-même.
