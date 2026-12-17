import type { Metadata } from 'next';
import { Heading } from '@/app/ui/components/heading';
import { Text } from '@/app/ui/components/text';
import { Select } from '@/app/ui/components/Select/select';
import { A11yReference } from '../_components/A11yReference';

export const metadata: Metadata = {
  title: 'Composant Select',
  description: 'Démonstration du composant Select : liste déroulante native accessible.',
};

const pays = (
  <>
    <option value="fr">France</option>
    <option value="be">Belgique</option>
    <option value="ch">Suisse</option>
    <option value="ca">Canada</option>
  </>
);

export default function SelectPage() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-10 p-3 sm:p-6">

      {/* Header */}
      <div className="text-center">
        <Heading as="h1">Select</Heading>
        <Text variant="lead" className="font-bold text-primary">
          Liste déroulante native accessible
        </Text>
      </div>

      <div className="flex w-full max-w-4xl flex-col gap-16">

        {/* ── SECTION 1 : TAILLES ── */}
        <section className="flex flex-col gap-8 border-b pb-12">
          <div className="space-y-1">
            <Heading as="h2" level={2}>Tailles</Heading>
            <Text variant="small">
              3 tailles disponibles via la prop <Text as="span" variant="code">size</Text>, alignées sur
              celles de l’Input. La taille <Text as="span" variant="code">md</Text> est celle par défaut.
            </Text>
          </div>
          <div className="flex flex-col gap-4 rounded-3xl border border-border-subtle bg-bg-subtle/30 p-6 sm:p-8">
            <Select label="Petit (sm)" size="sm" defaultValue="fr">{pays}</Select>
            <Select label="Standard (md)" size="md" defaultValue="be">{pays}</Select>
            <Select label="Grand (lg)" size="lg" defaultValue="ch">{pays}</Select>
          </div>
        </section>

        {/* ── SECTION 2 : ÉTATS ── */}
        <section className="flex flex-col gap-8 border-b pb-12">
          <div className="space-y-1">
            <Heading as="h2" level={2}>États</Heading>
            <Text variant="small">
              Les états <Text as="span" variant="code">error</Text>,{' '}
              <Text as="span" variant="code">disabled</Text> et <Text as="span" variant="code">required</Text> sont
              communiqués visuellement et aux technologies d’assistance, comme pour l’Input.
            </Text>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

            <div className="flex flex-col gap-4 rounded-2xl border border-border-subtle bg-bg-surface p-6">
              <Text variant="caption" className="font-bold text-text-muted">
                Erreur — <Text as="span" variant="code">error</Text>
              </Text>
              <Select label="Pays" required error errorMessage="Choisissez un pays." placeholder="Choisir un pays…" defaultValue="">
                {pays}
              </Select>
              <Text variant="small" className="text-text-muted">
                <Text as="span" variant="code">aria-invalid="true"</Text> +{' '}
                <Text as="span" variant="code">aria-describedby</Text> lié au message d’erreur.
              </Text>
            </div>

            <div className="flex flex-col gap-4 rounded-2xl border border-border-subtle bg-bg-surface p-6">
              <Text variant="caption" className="font-bold text-text-muted">
                Désactivé — <Text as="span" variant="code">disabled</Text>
              </Text>
              <Select label="Pays (non modifiable)" disabled defaultValue="fr">{pays}</Select>
              <Text variant="small" className="text-text-muted">
                L’attribut natif <Text as="span" variant="code">disabled</Text> retire la liste
                de l’ordre de tabulation et signale l’état aux lecteurs d’écran.
              </Text>
            </div>

            <div className="flex flex-col gap-4 rounded-2xl border border-border-subtle bg-bg-surface p-6">
              <Text variant="caption" className="font-bold text-text-muted">
                Obligatoire — <Text as="span" variant="code">required</Text> + <Text as="span" variant="code">placeholder</Text>
              </Text>
              <Select label="Pays de livraison" required placeholder="Choisir un pays…" defaultValue="">
                {pays}
              </Select>
              <Text variant="small" className="text-text-muted">
                Le placeholder est une option vide : avec <Text as="span" variant="code">required</Text>,
                le formulaire refuse ce choix. L’astérisque est masqué aux lecteurs d’écran.
              </Text>
            </div>

            <div className="flex flex-col gap-4 rounded-2xl border border-border-subtle bg-bg-surface p-6">
              <Text variant="caption" className="font-bold text-text-muted">
                Avec description — <Text as="span" variant="code">description</Text>
              </Text>
              <Select label="Langue de l’interface" description="Modifiable plus tard dans vos préférences." defaultValue="fr">
                <option value="fr">Français</option>
                <option value="en" lang="en">English</option>
                <option value="de" lang="de">Deutsch</option>
              </Select>
              <Text variant="small" className="text-text-muted">
                La description est liée via <Text as="span" variant="code">aria-describedby</Text>.
                Chaque langue porte son attribut <Text as="span" variant="code">lang</Text>.
              </Text>
            </div>

          </div>
        </section>

        {/* ── SECTION 3 : GROUPES ── */}
        <section className="flex flex-col gap-8 border-b pb-12">
          <div className="space-y-1">
            <Heading as="h2" level={2}>Groupes d’options</Heading>
            <Text variant="small">
              Les <Text as="span" variant="code">&lt;optgroup&gt;</Text> natifs regroupent les options ;
              leur <Text as="span" variant="code">label</Text> est annoncé par les lecteurs d’écran.
            </Text>
          </div>
          <div className="flex flex-col gap-4 rounded-3xl border border-border-subtle bg-bg-subtle/30 p-6 sm:p-8">
            <Select label="Ville" defaultValue="lyon">
              <optgroup label="France">
                <option value="paris">Paris</option>
                <option value="lyon">Lyon</option>
              </optgroup>
              <optgroup label="Belgique">
                <option value="bruxelles">Bruxelles</option>
                <option value="liege">Liège</option>
              </optgroup>
            </Select>
          </div>
        </section>

        {/* ── A11Y ── */}
        <A11yReference
          keyboard={[
            { keys: 'Tab / Maj+Tab', action: 'Atteint ou quitte la liste. Une liste `disabled` est sautée.' },
            { keys: 'Flèches haut / bas', action: 'Change l’option (Windows) ou ouvre la liste (macOS), selon le navigateur et le système.' },
            { keys: 'Alt+Flèche bas / Espace', action: 'Ouvre la liste des options (natif).' },
            { keys: 'Lettre', action: 'Va à la première option qui commence par cette lettre.' },
            { keys: 'Entrée / Échap', action: 'Valide ou annule le choix quand la liste est ouverte.' },
          ]}
          aria={[
            { name: '<select> natif', description: 'Rôle `combobox` implicite, options `option`, groupes `group` : aucune ARIA recréée. Couvert par des tests.' },
            { name: 'label', description: '`<label htmlFor>` relié par un `id` généré avec `useId`. Couvert par des tests.' },
            { name: 'aria-describedby', description: 'Pointe vers la description et, en erreur, vers le message. Couvert par des tests.' },
            { name: 'aria-invalid', description: '`true` en erreur, `false` sinon ; le message d’erreur a `role="alert"`. Couvert par des tests.' },
            { name: 'required', description: 'Attribut natif ; l’astérisque visuel est `aria-hidden`. Couvert par des tests.' },
            { name: 'Chevron', description: 'Icône décorative `aria-hidden` qui remplace la flèche native retirée par `appearance-none`.' },
          ]}
          wcag={[
            { criterion: '1.3.1 Information et relations', level: 'A', how: 'Label, description, erreur et groupes sont reliés par le HTML natif et `aria-describedby`.' },
            { criterion: '2.1.1 Clavier', level: 'A', how: 'Clavier natif du navigateur, sans code JavaScript.' },
            { criterion: '3.3.1 Identification des erreurs', level: 'A', how: 'Message texte relié au champ et `aria-invalid="true"`.' },
            { criterion: '3.3.2 Étiquettes ou instructions', level: 'A', how: 'Label visible toujours présent ; le placeholder n’en tient pas lieu.' },
            { criterion: '1.4.3 Contraste (minimum)', level: 'AA', how: 'Texte 17,74 ; texte en erreur 6,47 (mesuré dans Chromium, sur fond blanc).' },
            { criterion: '1.4.11 Contraste des éléments non textuels', level: 'AA', how: 'Bordure 4,83 sur le champ blanc et 4,39 sur le fond de page ; chevron 7,56 ; bordure en erreur 6,47 (mesuré dans Chromium).' },
            { criterion: '2.4.7 Focus visible', level: 'AA', how: 'Anneau global `--focus-ring` (3 px blanc + 2 px #3730a3), mesuré dans Chromium.' },
            { criterion: '2.5.8 Taille de la cible (minimum)', level: 'AA', how: 'Hauteur 32, 40 et 48 px selon la taille (mesuré dans Chromium).' },
            { criterion: '4.1.2 Nom, rôle et valeur', level: 'A', how: 'Rôle, nom et valeur exposés par le `<select>` natif.' },
          ]}
          limits={[
            'jsdom ne simule pas les flèches dans un `<select>` : les tests changent la valeur avec `selectOptions`. Dans Chromium (Linux), Flèche bas et la saisie d’une lettre changent bien l’option ; macOS et Safari restent à vérifier à la main.',
            'Le style de la liste ouverte (les options) dépend du navigateur et du système : seul le champ fermé est stylé.',
            'Pas de recherche ni d’options riches (images, descriptions) : pour cela il faudrait un combobox APG sur mesure.',
            'Pas de choix multiple : préférer un `CheckboxGroup`.',
            'Comportement au lecteur d’écran (NVDA, VoiceOver, et VoiceOver iOS pour la liste mobile) : test manuel à faire.',
          ]}
        />

      </div>
    </div>
  );
}
