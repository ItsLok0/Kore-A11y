# Règles d'accessibilité
- Next.js 16 a des conventions changées : lire le guide pertinent dans `node_modules/next/dist/docs/` avant de coder (voir aussi `AGENTS.md`).
- HTML sémantique d'abord, ARIA en dernier recours ; patterns WAI-ARIA APG.
- Focus visible, contraste suffisant, jamais d'information portée par la couleur seule.
- Un composant n'est terminé que s'il a des tests : axe (`toHaveNoViolations`), nom accessible + attributs ARIA, usage au clavier.
- Les tests jsdom ne remplacent pas un test manuel clavier + lecteur d'écran : le signaler quand c'est pertinent.
