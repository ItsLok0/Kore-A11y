import { Switch } from '@/app/ui/components/Switch/switch';
import { Heading } from '@/app/ui/components/heading';
import { Text } from '@/app/ui/components/text';
import { A11yReference } from '../_components/A11yReference';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Composant Switch',
  description: 'Démonstration d\'un interrupteur on/off accessible, selon le pattern APG Switch.',
};

export default function SwitchDemoPage() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-10 p-3 sm:p-6">

      {/* Header */}
      <div className="text-center">
        <Heading as="h1">Interrupteurs</Heading>
        <Text variant="lead" className="font-bold text-primary">
          Switch accessible (pattern APG)
        </Text>
      </div>

      <div className="flex w-full max-w-4xl flex-col gap-16">

        {/* ── SECTION 1 : ÉTATS DE BASE ── */}
        <section className="flex flex-col gap-8 border-b pb-12">
          <div className="space-y-1">
            <Heading as="h2" level={2}>États de base</Heading>
            <Text variant="small">
              Un switch choisit entre deux valeurs, activé ou désactivé, avec effet
              immédiat. La pastille change de côté : l'état ne dépend pas de la couleur.
            </Text>
          </div>
          <div className="flex flex-col gap-4 rounded-3xl border border-border-subtle bg-bg-subtle/30 p-6 sm:p-8">
            <Switch label="Notifications par e-mail" />
            <Switch label="Sauvegarde dans le cloud" defaultChecked />
            <Switch
              label="Localisation"
              description="La description est reliée par aria-describedby, hors du nom accessible."
            />
          </div>
        </section>

        {/* ── SECTION 2 : CAS D'USAGE ── */}
        <section className="flex flex-col gap-8 border-b pb-12">
          <div className="space-y-1">
            <Heading as="h2" level={2}>Cas d'usage</Heading>
            <Text variant="small">
              Groupe nommé par <Text as="span" variant="code">fieldset</Text> +{' '}
              <Text as="span" variant="code">legend</Text>, état{' '}
              <Text as="span" variant="code">disabled</Text>, et choix entre switch et case à cocher.
            </Text>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

            <div className="flex flex-col gap-4 rounded-2xl border border-border-subtle bg-bg-surface p-6">
              <Text variant="caption" className="font-bold text-text-muted">
                Groupe — <Text as="span" variant="code">fieldset</Text>
              </Text>
              <fieldset className="m-0 flex flex-col gap-4 border-none p-0">
                <Text as="legend" className="mb-1">Préférences d'accessibilité</Text>
                <Switch label="Réduire les animations" />
                <Switch label="Soulignement des liens" defaultChecked />
              </fieldset>
            </div>

            <div className="flex flex-col gap-4 rounded-2xl border border-border-subtle bg-bg-surface p-6">
              <Text variant="caption" className="font-bold text-text-muted">
                Désactivé — <Text as="span" variant="code">disabled</Text>
              </Text>
              <Switch label="Synchronisation" disabled description="Connectez-vous pour l'activer." />
              <Switch label="Sauvegarde automatique" disabled defaultChecked />
              <Text variant="small" className="text-text-muted">
                L'attribut natif retire le switch de l'ordre de tabulation. Expliquez
                pourquoi l'option est indisponible dans la description.
              </Text>
            </div>

            <div className="flex flex-col gap-4 rounded-2xl border border-border-subtle bg-bg-surface p-6 sm:col-span-2">
              <Text variant="caption" className="font-bold text-text-muted">
                Switch ou case à cocher ?
              </Text>
              <Text variant="small" className="text-text-muted">
                Switch : réglage on/off appliqué tout de suite (« Notifications activé »).
                Case à cocher : choix validé plus tard par un bouton, réponse dans une
                liste, ou état intermédiaire possible. Dans les deux cas, le label ne
                change jamais avec l'état.
              </Text>
            </div>

          </div>
        </section>

        {/* ── RÉFÉRENCE A11Y ── */}
        <A11yReference
          keyboard={[
            { keys: "Tab / Maj+Tab", action: "Place le focus sur chaque switch ; un switch `disabled` est sauté. Couvert par un test." },
            { keys: "Espace", action: "Active ou désactive le switch (comportement natif de l'`input`). Couvert par un test." },
            { keys: "Entrée", action: "Optionnelle dans l'APG : non gérée, comme dans l'exemple APG à base d'`input` checkbox." },
            { keys: "Clic sur le label", action: "Bascule le switch : `label` relié par `for`/`id`. Couvert par un test." },
          ]}
          aria={[
            { name: "input type=\"checkbox\" + role=\"switch\"", description: "Élément natif pour le clavier, l'état et les formulaires ; `role=\"switch\"` fait annoncer « activé / désactivé ». Couvert par un test." },
            { name: "checked (pas aria-checked)", description: "Sur un `input`, l'APG demande l'attribut natif `checked` : aucun état ARIA à synchroniser. Couvert par un test." },
            { name: "label for/id", description: "Nom accessible fixe, qui ne change pas avec l'état (règle APG). Couvert par un test." },
            { name: "aria-describedby", description: "Relie la description, placée hors du `label` pour ne pas allonger le nom. Couvert par un test." },
            { name: "fieldset / legend", description: "Regroupe plusieurs switchs sous un nom de groupe (rôle « group »). Couvert par un test." },
            { name: "aria-hidden=\"true\"", description: "Rail et pastille sont décoratifs : seul l'`input` est exposé." },
          ]}
          wcag={[
            { criterion: "4.1.2 Nom, rôle et valeur", level: "A", how: "Rôle « switch », nom issu du label, état coché natif (tests `getByRole('switch', { name })`)." },
            { criterion: "2.1.1 Clavier", level: "A", how: "Espace bascule le switch, Tab l'atteint ; testé." },
            { criterion: "1.3.1 Info et relations", level: "A", how: "Label relié par `for`/`id`, description par `aria-describedby`, groupe par `fieldset`/`legend`." },
            { criterion: "1.4.1 Utilisation de la couleur", level: "A", how: "La position de la pastille et une coche indiquent l'état, en plus de la couleur." },
            { criterion: "1.4.11 Contraste du non-textuel", level: "AA", how: "Bordure et pastille `secondary` (#6B7280) sur blanc ≈ 4,8:1 ; pastille blanche sur `primary` (#3730A3) ≈ 10:1 (calculés, à confirmer par mesure)." },
            { criterion: "2.4.7 Focus visible", level: "AA", how: "Anneau `--focus-ring` reporté sur le rail via `peer-focus-visible`, l'`input` étant transparent." },
            { criterion: "2.5.8 Taille de la cible (minimum)", level: "AA", how: "L'`input` couvre tout le rail (44 × 24 px) et le label est aussi cliquable." },
          ]}
          limits={[
            "Mode contraste élevé (Windows) : couleurs système `CanvasText` / `Highlight` prévues, non testées sur Windows.",
            "`prefers-reduced-motion` coupe la transition de la pastille ; non vérifié à la main.",
            "Annonce « activé / désactivé » : dépend du lecteur d'écran. Test manuel avec NVDA et VoiceOver à faire.",
            "Pas de variante de taille ni d'état d'erreur : un switch s'applique tout de suite, une erreur relève plutôt d'une case à cocher dans un formulaire.",
          ]}
        />

      </div>
    </div>
  );
}
