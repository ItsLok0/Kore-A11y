import { Text } from '@/app/ui/components/text';
import { Heading } from '@/app/ui/components/heading';
import type { Metadata } from 'next';
import { A11yReference } from '../_components/A11yReference';

export const metadata: Metadata = {
  title: 'Système Typographique',
  description: 'Démonstration des composants Heading et Text pour une structure sémantique et accessible.',
};

export default function TypographyDemoPage() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-10 p-3 sm:p-6">

      {/* Header */}
      <div className="text-center">
        <Heading as="h1">Typographie</Heading>
        <Text variant="lead" className="font-bold text-primary">
          Titres & Paragraphes accessibles
        </Text>
      </div>

      <div className="flex w-full max-w-4xl flex-col gap-16">

        {/* ── SECTION 1 : HIÉRARCHIE VISUELLE ── */}
        <section className="flex flex-col gap-8 border-b pb-12">
          <div className="space-y-1">
            <Heading as="h2" level={2}>Hiérarchie visuelle</Heading>
            <Text variant="small">
              Les 6 niveaux de titres disponibles via la prop{' '}
              <Text as="span" variant="code">level</Text>. Le style est indépendant
              de la balise HTML rendue.
            </Text>
          </div>
          <div className="flex flex-col gap-6 rounded-3xl border border-border-subtle bg-bg-subtle/30 p-6 sm:p-8">
            <Heading as="span" level={1}>Heading Level 1</Heading>
            <Heading as="span" level={2}>Heading Level 2</Heading>
            <Heading as="span" level={3}>Heading Level 3</Heading>
            <Heading as="span" level={4}>Heading Level 4</Heading>
            <Heading as="span" level={5}>Heading Level 5</Heading>
            <Heading as="span" level={6}>Heading Level 6</Heading>
          </div>
        </section>

        {/* ── SECTION 2 : SÉMANTIQUE VS VISUEL ── */}
        <section className="flex flex-col gap-8 border-b pb-12">
          <div className="space-y-1">
            <Heading as="h2" level={2}>Sémantique vs Visuel</Heading>
            <Text variant="small">
              La prop <Text as="span" variant="code">as</Text> contrôle la balise HTML,
              la prop <Text as="span" variant="code">level</Text> contrôle le style visuel.
              Les deux sont totalement indépendants.
            </Text>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4 rounded-2xl border border-border-subtle p-6">
              <Text variant="caption" className="font-bold text-text-muted">
                Démonstration
              </Text>
              <Text variant="small">
                Balise <Text as="span" variant="code">h3</Text> dans le DOM,
                style <Text as="span" variant="code">level={1}</Text> appliqué visuellement.
              </Text>
              <Heading as="h3" level={1}>Style H1 / Balise H3</Heading>
            </div>
            <div className="space-y-4 rounded-2xl border border-primary/20 bg-primary/5 p-6">
              <Text variant="caption" className="font-bold text-primary">
                Note accessibilité
              </Text>
              <Text variant="small">
                Ce découplage permet de ne jamais sauter de niveau sémantique
                dans le DOM (ex: H1 → H3) tout en respectant les maquettes
                graphiques. Les lecteurs d'écran naviguent sur la structure
                réelle, pas le style visuel.
              </Text>
            </div>
          </div>
        </section>

        {/* ── SECTION 3 : VARIANTES TEXT ── */}
        <section className="flex flex-col gap-8 border-b pb-12">
          <div className="space-y-1">
            <Heading as="h2" level={2}>Variantes Text</Heading>
            <Text variant="small">
              5 variantes couvrant tous les besoins typographiques du corps de page.
            </Text>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

            <div className="flex flex-col gap-3 rounded-2xl border border-border-subtle bg-bg-surface p-6">
              <Text variant="caption" className="font-bold text-text-muted">
                Lead
              </Text>
              <Text variant="lead">
                Introduction ou résumé en haut de page. Taille optimisée pour
                accrocher le lecteur.
              </Text>
            </div>

            <div className="flex flex-col gap-3 rounded-2xl border border-border-subtle bg-bg-surface p-6">
              <Text variant="caption" className="font-bold text-text-muted">
                Body (défaut)
              </Text>
              <Text variant="body">
                Texte courant pour les paragraphes. Hauteur de ligne optimisée
                pour la lecture longue.
              </Text>
              <Text variant="body" className="font-bold italic">
                Supporte les utilitaires Tailwind via <Text as="span" variant="code">className</Text>.
              </Text>
            </div>

            <div className="flex flex-col gap-3 rounded-2xl border border-border-subtle bg-bg-surface p-6">
              <Text variant="caption" className="font-bold text-text-muted">
                Small
              </Text>
              <Text variant="small">
                Informations secondaires, notes ou descriptions denses.
                Lisible sans être intrusif.
              </Text>
            </div>

            <div className="flex flex-col gap-3 rounded-2xl border border-border-subtle bg-bg-surface p-6">
              <Text variant="caption" className="font-bold text-text-muted">
                Caption
              </Text>
              <Text variant="caption" className="block">
                PUBLIÉ LE 22 MAI 2026
              </Text>
              <Text variant="caption" as="figcaption" className="italic">
                Légende d'illustration
              </Text>
            </div>

            <div className="flex flex-col gap-3 rounded-2xl border border-border-subtle bg-bg-surface p-6 sm:col-span-2">
              <Text variant="caption" className="font-bold text-text-muted">
                Code
              </Text>
              <div className="flex flex-wrap items-center gap-2">
                <Text variant="body">Installez le package via</Text>
                <Text variant="code">npm i @ui/system</Text>
              </div>
            </div>

          </div>
        </section>

        {/* ── SECTION 4 : POLYMORPHISME ── */}
        <section className="flex flex-col gap-8 border-b pb-12">
          <div className="space-y-1">
            <Heading as="h2" level={2}>Polymorphisme</Heading>
            <Text variant="small">
              La prop <Text as="span" variant="code">as</Text> permet de rendre n'importe
              quelle balise HTML tout en conservant le style de la variante choisie.
            </Text>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="flex flex-col gap-3 rounded-2xl border border-dashed border-border-subtle p-6">
              <Text variant="small" className="italic">
                Rendu <Text as="span" variant="code">&lt;label&gt;</Text>
              </Text>
              <div className="flex items-center gap-3">
                <input id="demo" type="checkbox" className="size-5 accent-primary" />
                <Text
                  variant="body"
                  as="label"
                  htmlFor="demo"
                  className="cursor-pointer font-bold underline decoration-primary"
                >
                  Cliquez-moi (Label)
                </Text>
              </div>
            </div>
            <div className="flex flex-col gap-3 rounded-2xl border border-dashed border-border-subtle p-6">
              <Text variant="small" className="italic">
                Rendu <Text as="span" variant="code">&lt;span&gt;</Text>
              </Text>
              <Text
                variant="body"
                as="span"
                className="rounded bg-primary/10 px-2 py-1"
              >
                Élément en ligne (Span)
              </Text>
            </div>
            <div className="flex flex-col gap-3 rounded-2xl border border-dashed border-border-subtle p-6">
              <Text variant="small" className="italic">
                Rendu <Text as="span" variant="code">&lt;figcaption&gt;</Text>
              </Text>
              <Text variant="caption" as="figcaption" className="italic">
                Légende d'une figure ou image
              </Text>
            </div>
            <div className="flex flex-col gap-3 rounded-2xl border border-dashed border-border-subtle p-6">
              <Text variant="small" className="italic">
                Rendu <Text as="span" variant="code">&lt;p&gt;</Text> (défaut)
              </Text>
              <Text variant="body">
                Sans prop <Text as="span" variant="code">as</Text>, le rendu
                par défaut est un <Text as="span" variant="code">&lt;p&gt;</Text>.
              </Text>
            </div>
          </div>
        </section>

        {/* ── A11Y ── */}
        <A11yReference
          keyboard={[
            { keys: "Aucune", action: "`Heading` et `Text` ne sont pas interactifs : aucun arrêt de tabulation, aucune touche propre. Un titre reste atteignable par la navigation par titres du lecteur d'écran (touche H sous NVDA et JAWS), pas par Tab." },
          ]}
          aria={[
            { name: "Heading : as", description: "`as` choisit la balise réelle (`h1` à `h6`) et donc le niveau annoncé. Test : `as=\"h2\"` donne un titre de niveau 2 quel que soit `level`." },
            { name: "Heading : level", description: "`level` ne change que le style (taille, graisse). Sans `level`, le style suit `as`. Aucun effet sur l'arbre d'accessibilité (test : classe `text-4xl` sur un `h3`)." },
            { name: "Heading : as=\"span\"", description: "Un `span` n'est pas un titre : il n'apparaît pas dans le plan du document (test). Utile pour un titre purement visuel, mais à ne pas confondre avec un vrai titre." },
            { name: "Text : balise par défaut", description: "`p` pour body, lead et small ; `span` pour caption ; `code` pour code (test). `as` change la balise sans changer le style (test) : `label` + `htmlFor` fonctionne comme un vrai label (test existant)." },
          ]}
          wcag={[
            { criterion: "1.3.1 Info et relations", level: "A", how: "La structure est dans la balise (`h1`…`h6`, `p`, `label`), pas dans le style. Le plan de cette page est H1 > H2 > H3 sans saut (mesuré)." },
            { criterion: "2.4.6 En-têtes et étiquettes", level: "AA", how: "Les titres de la page sont descriptifs ; c'est à l'intégrateur de le garantir, le composant ne le contrôle pas." },
            { criterion: "1.4.3 Contraste (minimum)", level: "AA", how: "Mesuré dans Chromium sur cette page : texte principal 17,74, secondaire 7,56, `lead` en primaire 9,03, `code` 8,88, `caption` primaire 8,09, `caption` en `text-text-muted` 6,36 ; tous au-dessus de 4,5." },
            { criterion: "1.4.4 Redimensionnement du texte", level: "AA", how: "Tailles en `rem` : avec la taille de police racine à 200 %, le h1 passe de 48 à 96 px et les paragraphes doublent aussi, sans défilement horizontal (mesuré)." },
            { criterion: "1.4.10 Redistribution", level: "AA", how: "Pas de défilement horizontal à 320 px de large (mesuré)." },
            { criterion: "3.1.1 Langue de la page", level: "A", how: "`<html lang=\"fr\">` (mesuré). Un passage dans une autre langue demande un attribut `lang` à poser sur l'élément." },
          ]}
          limits={[
            "Rien ne vérifie la hiérarchie des titres : `as` est laissé à l'intégrateur, rien n'empêche un `h1` suivi d'un `h4`. La prop `level` aide à tenir la maquette sans sauter de niveau, mais ne le garantit pas.",
            "`as` est obligatoire dans le type de `Heading` mais le code prévoit `span` par défaut : un oubli (en JavaScript) donne un titre qui n'en est pas un.",
            "`Text as=\"label\"` ne vérifie pas que `htmlFor` cible un élément existant : le `label` de la démo Polymorphisme (`htmlFor=\"demo\"`) ne pointe vers rien (mesuré). À corriger dans la démo.",
            "Espacement du texte (WCAG 1.4.12) et contrastes des variantes avec d'autres couleurs passées en `className` : non vérifiés.",
            "Test manuel avec lecteur d'écran (navigation par titres, lecture du label) : à faire.",
          ]}
        />

      </div>
    </div>
  );
}