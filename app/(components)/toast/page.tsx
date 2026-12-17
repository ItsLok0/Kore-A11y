import type { Metadata } from 'next';
import { Heading } from '@/app/ui/components/heading';
import { Text } from '@/app/ui/components/text';
import { ToastProvider } from '@/app/ui/components/Toast/toast';
import { ToastActionDemo, ToastBurstDemo, ToastVariantsDemo } from '@/app/ui/components/Toast/toastDemo';
import { A11yReference } from '../_components/A11yReference';

export const metadata: Metadata = {
  title: 'Composant Toast',
  description: 'Démonstration du composant Toast : notifications temporaires annoncées sans déplacer le focus.',
};

export default function ToastPage() {
  return (
    // Dans une application, le ToastProvider se place une seule fois dans app/layout.tsx.
    // Ici il entoure la page de démo pour ne pas ajouter une région de notifications aux autres pages.
    <ToastProvider>
      <div className="flex flex-1 flex-col items-center justify-center gap-10 p-3 sm:p-6">
        <div className="text-center">
          <Heading as="h1">Toast</Heading>
          <Text variant="lead" className="font-bold text-primary">
            Notifications annoncées sans voler le focus
          </Text>
        </div>

        <div className="flex w-full max-w-4xl flex-col gap-16">
          {/* ── SECTION 1 : VARIANTES ── */}
          <section className="flex flex-col gap-8 border-b pb-12">
            <div className="space-y-1">
              <Heading as="h2" level={2}>Variantes</Heading>
              <Text variant="small">
                Succès, information et avertissement sont annoncés poliment et se ferment seuls après 6 secondes
                (pause au survol et au focus). L’erreur interrompt la lecture et reste jusqu’à sa fermeture.
              </Text>
            </div>
            <div className="flex flex-wrap justify-center gap-6 rounded-3xl border border-border-subtle bg-bg-subtle/30 p-6 sm:p-8">
              <ToastVariantsDemo />
            </div>
          </section>

          {/* ── SECTION 2 : CAS D'USAGE ── */}
          <section className="flex flex-col gap-8 border-b pb-12">
            <div className="space-y-1">
              <Heading as="h2" level={2}>Cas d’usage</Heading>
              <Text variant="small">
                Scénarios concrets d’intégration dans une interface réelle.
              </Text>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

              <div className="flex flex-col gap-3 rounded-2xl border border-border-subtle bg-bg-surface p-6">
                <Text variant="caption" className="font-bold text-text-muted">
                  Avec une action
                </Text>
                <ToastActionDemo />
                <Text variant="small" className="text-text-muted">
                  Un toast avec action ne disparaît jamais seul : il faut pouvoir l’atteindre au clavier.
                  Appuyez sur <kbd><Text as="span" variant="code">F8</Text></kbd> pour aller aux notifications,
                  puis sur <kbd><Text as="span" variant="code">Échap</Text></kbd> pour fermer.
                </Text>
              </div>

              <div className="flex flex-col gap-3 rounded-2xl border border-border-subtle bg-bg-surface p-6">
                <Text variant="caption" className="font-bold text-text-muted">
                  Plusieurs toasts
                </Text>
                <ToastBurstDemo />
                <Text variant="small" className="text-text-muted">
                  Chaque toast est ajouté à la région : deux messages simultanés sont tous les deux lus, aucun
                  n’écrase l’autre.
                </Text>
              </div>

            </div>
          </section>

          <A11yReference
            keyboard={[
              { keys: 'F8', action: 'Amène le focus sur le premier bouton des notifications, depuis n’importe où dans la page. Sans notification, ne fait rien.' },
              { keys: 'Tab / Maj+Tab', action: 'Passe d’un bouton à l’autre (action, Fermer). Les notifications sont aussi à la fin de l’ordre de tabulation.' },
              { keys: 'Échap', action: 'Ferme le toast qui a le focus. Le focus passe au toast suivant, sinon revient là où il était avant F8.' },
              { keys: 'Entrée / Espace', action: 'Active l’action ou le bouton Fermer. L’action ferme aussi le toast.' },
            ]}
            aria={[
              { name: 'Régions live dédiées', description: 'Le `ToastProvider` rend deux régions vides dès le chargement : `role="alert"` (erreurs) et `role="status"` (le reste). Le toast est rendu dans la région : le texte vu est le texte lu, une seule fois. Couvert par des tests.' },
              { name: 'Pourquoi pas useAnnouncer', description: 'Les régions de `app/layout.tsx` ne gardent qu’un texte : deux annonces simultanées s’écrasent, et le texte visible serait lu une deuxième fois.' },
              { name: 'aria-atomic="false"', description: '`status` et `alert` sont atomiques par défaut : sans cet attribut, chaque nouveau toast ferait relire tous les toasts déjà affichés. Couvert par un test.' },
              { name: 'section aria-label', description: 'Les régions sont dans un repère « Notifications (F8) », avec `aria-keyshortcuts="F8"` : on le retrouve dans la liste des repères du lecteur d’écran.' },
              { name: 'Préfixe sr-only', description: 'Le type est lu en texte (« Succès : », « Erreur : »…) ; l’icône est `aria-hidden`. Couvert par des tests.' },
              { name: 'Fermer la notification', description: 'Bouton natif avec `aria-label`, l’icône × est décorative.' },
            ]}
            wcag={[
              { criterion: '4.1.3 Messages d’état', level: 'AA', how: 'Le message est annoncé par une région live sans recevoir le focus.' },
              { criterion: '2.2.1 Réglage du délai', level: 'A', how: 'Le minuteur s’arrête au survol et au focus et reprend avec le temps restant. Les erreurs et les toasts avec action ne disparaissent jamais seuls. Durée réglable par l’application (`duration` du provider ou du toast).' },
              { criterion: '2.4.3 Parcours du focus', level: 'A', how: 'Le focus n’est jamais déplacé à l’apparition. À la fermeture d’un toast qui a le focus, il est replacé (toast suivant ou élément d’origine) au lieu d’être perdu.' },
              { criterion: '2.1.1 Clavier', level: 'A', how: 'F8, Tab, Entrée, Espace et Échap couvrent toutes les actions.' },
              { criterion: '1.4.1 Utilisation de la couleur', level: 'A', how: 'Icône + préfixe textuel lu ; la bordure colorée n’est qu’un renfort.' },
              { criterion: '1.4.11 Contraste des éléments non textuels', level: 'AA', how: 'Icônes sur fond blanc : 7,68 (succès), 5,93 (information), 5,02 (avertissement), 6,47 (erreur), mesuré dans Chromium.' },
              { criterion: '2.5.8 Taille de la cible (minimum)', level: 'AA', how: 'Bouton Fermer : 32 × 32 px (mesuré dans Chromium).' },
              { criterion: '1.4.10 Redistribution', level: 'AA', how: 'À 320 px de large, le toast occupe 288 px et la page ne défile pas horizontalement (mesuré dans Chromium).' },
              { criterion: '2.3.3 Animation à partir d’interactions', level: 'AAA', how: 'L’animation d’entrée utilise `motion-safe:` : aucune si l’utilisateur réduit les animations.' },
            ]}
            limits={[
              '1.4.13 (contenu au survol ou au focus) ne s’applique pas : le toast n’apparaît pas au survol ni au focus d’un élément.',
              'La pause au survol couvre toute la zone des notifications, pas un seul toast. Rien ne met en pause quand l’onglet passe en arrière-plan.',
              'Le texte des boutons (action, « Fermer la notification ») fait partie de la région live : certains lecteurs d’écran peuvent le lire avec le message. Non testé avec un lecteur d’écran.',
              'Les boutons Fermer ont tous le même nom : dans la liste des boutons du lecteur d’écran, on ne sait pas quel toast chacun ferme.',
              'F8 peut entrer en conflit avec un raccourci du système ou du lecteur d’écran. Aucune limite au nombre de toasts affichés.',
              'Les régions live se comportent différemment selon le couple navigateur + lecteur d’écran. Test manuel (NVDA, VoiceOver) : à faire.',
            ]}
          />
        </div>
      </div>
    </ToastProvider>
  );
}
