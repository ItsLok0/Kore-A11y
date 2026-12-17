# Kore A11Y — Bibliothèque de composants accessibles *(WIP)*

<img width="700" height="400" alt="Aperçu de Kore A11Y" src="https://github.com/user-attachments/assets/161b07e0-f3ea-4fc4-8c73-a15b64e730dc" />

🔗 **[Voir la démo live →](https://kore-a11y-pierre.vercel.app/)**

> Bibliothèque de composants React accessibles, conformes **WCAG 2.2**, construite avec **Next.js 16** et **Tailwind CSS 4**.

---

## Composants disponibles

| Composant | Statut |
|-----------|--------|
| `<Text>`, `<Heading>` | ✅ Disponible, testé (axe, ARIA, clavier) |
| `<Button>`, `<ButtonLink>` | ✅ Disponible, testé (axe, ARIA, clavier) |
| `<Input>`, `<TextArea>` | ✅ Disponible, testé (axe, ARIA, clavier) |
| `<Checkbox>`, `<CheckboxGroup>` | ✅ Disponible, testé (axe, ARIA, clavier) |
| `<Accordion>`, `<Tab>` | ✅ Disponible, testé (axe, ARIA, clavier) |
| `<Modal>` | ✅ Disponible, testé (axe, ARIA, clavier) |
| `<Tooltip>`, `<Popover>` | ✅ Disponible, testé (axe, ARIA, clavier) |
| `<Badge>`, `<StatusIndicator>`, `<Card>` | ✅ Disponible, testé (axe, ARIA, clavier) |
| `<Breadcrumbs>`, `<NavDropdown>`, `<SkipLink>` | ✅ Disponible, testé (axe, ARIA, clavier) |
| `<Toast>` (`ToastProvider`, `useToast`) | ✅ Disponible, testé (axe, ARIA, clavier) |
| `<Select>` | ✅ Disponible, testé (axe, ARIA, clavier) |

Les tests automatiques ne remplacent pas un test manuel au clavier et au lecteur d'écran : celui-ci reste à faire (voir la roadmap).

---

## Pourquoi ce projet ?

En tant que développeur frontend spécialisé en accessibilité, j'ai conçu Kore A11Y pour trois raisons concrètes :

1. **Prouver la maîtrise technique** — Next.js 16 App Router, React 19, TypeScript strict
2. **Implémenter des patterns d'accessibilité complexes** — au-delà du simple `alt` sur les images
3. **Documenter chaque choix** — pourquoi et comment chaque composant est accessible

---

## Stack

| Technologie | Rôle |
|-------------|------|
| **Next.js 16 (App Router)** | Rendu serveur, routage optimisé, SEO |
| **React 19** | Composants réutilisables, performances UI |
| **Tailwind CSS 4** | Utility-first, compilation rapide |
| **TypeScript** | Typage statique, moins d'erreurs à la source |
| **ESLint + jsx-a11y** | Détection des problèmes d'accessibilité en temps réel |

---

## Focus accessibilité

Chaque composant est audité selon trois critères :

- **Navigation clavier** — gestion du focus (`tabindex`, `focus-visible`)
- **Sémantique HTML5** — balises natives avant tout, ARIA en dernier recours
- **Attributs ARIA** — uniquement là où c'est nécessaire (pas d'ARIA cosmétique)

---

## Lancer le projet en local

**Prérequis** : Node.js v20+ et pnpm installés.

```bash
# Cloner le repo
git clone https://github.com/ItsLok0/Kore-A11y.git
cd Kore-A11y

# Installer les dépendances
pnpm i

# Lancer le serveur de dev
pnpm dev
```

Ouvre ensuite [http://localhost:3000](http://localhost:3000).

---

## Tests

Les tests utilisent [Vitest](https://vitest.dev), [Testing Library](https://testing-library.com) et [vitest-axe](https://github.com/chaance/vitest-axe) (moteur axe-core).

```bash
pnpm test          # lance tous les tests une fois
pnpm test:watch    # relance les tests à chaque modification
```

Chaque composant testé vérifie :
- aucune violation d'accessibilité détectée par axe (`toHaveNoViolations`) ;
- le nom accessible et les attributs ARIA (`aria-expanded`, `aria-invalid`, `aria-describedby`, `aria-busy`...) ;
- l'usage au clavier (Entrée, Espace).

Composants couverts : Button, ButtonLink, Input, TextArea, Checkbox, CheckboxGroup, Accordion, Tab, Modal, Tooltip, Popover, Select, Badge, StatusIndicator, Card, Toast, Heading, Text, Breadcrumbs, NavDropdown, SkipLink. Une CI GitHub Actions les lance à chaque pull request.

**Limites à connaître** : les tests automatiques (jsdom + axe) ne détectent qu'une partie des problèmes. Ils ne remplacent pas un test manuel au clavier et avec un lecteur d'écran (NVDA, VoiceOver). Le comportement du Tooltip « survolable » (WCAG 1.4.13, `safePolygon`) se vérifie à la souris, jsdom n'ayant pas de géométrie.

---

## Structure du projet

```
/app/ui/components   → Composants réutilisables (Text, Button, Input...)
/app/layout/         → Éléments de structure (Header, SkipLink, ...)
```

---

## Méthodologie

Projet réalisé en autonomie avec une approche **SCRUM allégée** :
- GitHub Issues pour le suivi des sprints
- Chaque composant passe par une vérification théorique avant implémentation

---

## Roadmap

- [x] Composants de base (Text, Heading, Button, Input, Textarea)
- [x] Composants complexes (Modal, Accordion, Tab, Tooltip, Popover...)
- [x] Composant Toast
- [x] Composant Select
- [ ] Page de documentation par composant
- [x] Tests automatisés accessibilité (Vitest + vitest-axe) sur tous les composants existants (axe + ARIA + clavier)
- [ ] Test manuel lecteur d'écran (NVDA / VoiceOver) sur chaque composant

---

## Auteur

**Pierre Parent** — Développeur Fullstack | Next.js · Angular · TypeScript | Accessibilité RGAA

[![Portfolio](https://img.shields.io/badge/Portfolio-000?style=flat&logo=vercel&logoColor=white)](https://portfolio-pp-gamma.vercel.app/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=flat&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/pierre-parent-dev/)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat&logo=github&logoColor=white)](https://github.com/ItsLok0)
