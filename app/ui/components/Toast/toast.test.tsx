import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'vitest-axe';
import { ToastProvider, useToast, type ToastOptions } from './toast';

// Bouton qui déclenche un toast : reproduit l'usage réel (le focus part d'un contrôle de la page).
function Trigger({ options, label = 'Déclencher' }: { options: ToastOptions; label?: string }) {
  const { toast } = useToast();
  return <button onClick={() => toast(options)}>{label}</button>;
}

function setup(options: ToastOptions, duration?: number) {
  const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
  render(
    <ToastProvider duration={duration}>
      <Trigger options={options} />
    </ToastProvider>,
  );
  return { user, trigger: screen.getByRole('button', { name: 'Déclencher' }) };
}

const region = () => screen.getByRole('region', { name: 'Notifications (F8)' });
const advance = (ms: number) => act(() => vi.advanceTimersByTime(ms));

// shouldAdvanceTime : sans lui, userEvent attend des minuteurs figés et le test se bloque.
beforeEach(() => vi.useFakeTimers({ shouldAdvanceTime: true }));
afterEach(() => vi.useRealTimers());

describe('Toast', () => {
  it('n’a aucune violation axe, sans toast puis avec un toast de chaque type', async () => {
    vi.useRealTimers(); // axe s'appuie sur des minuteurs réels
    const user = userEvent.setup();
    const { container } = render(
      <ToastProvider>
        <Trigger label="Succès" options={{ title: 'Enregistré', variant: 'success', description: 'Vos modifications sont en ligne.' }} />
        <Trigger label="Erreur" options={{ title: 'Échec de l’envoi', variant: 'danger' }} />
        <Trigger label="Action" options={{ title: 'Message supprimé', action: { label: 'Annuler', onClick: () => {} } }} />
      </ToastProvider>,
    );
    expect(await axe(container)).toHaveNoViolations();
    await user.click(screen.getByRole('button', { name: 'Succès' }));
    await user.click(screen.getByRole('button', { name: 'Erreur' }));
    await user.click(screen.getByRole('button', { name: 'Action' }));
    expect(await axe(container)).toHaveNoViolations();
  });

  describe('régions live et ARIA', () => {
    it('les régions existent et sont vides avant le premier toast (sinon l’ajout n’est pas annoncé)', () => {
      setup({ title: 'x' });
      expect(within(region()).getByRole('status')).toBeEmptyDOMElement();
      expect(within(region()).getByRole('alert')).toBeEmptyDOMElement();
      expect(region()).toHaveAttribute('aria-keyshortcuts', 'F8');
    });

    it('un toast de succès va dans la région polie (status), avec le type lu en texte', async () => {
      const { user, trigger } = setup({ title: 'Enregistré', variant: 'success' });
      await user.click(trigger);
      const status = within(region()).getByRole('status');
      expect(status).toHaveTextContent('Succès : Enregistré');
      expect(status).toHaveAttribute('aria-atomic', 'false');
      expect(within(region()).getByRole('alert')).toBeEmptyDOMElement();
      expect(status.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
    });

    it('un toast d’erreur va dans la région assertive (alert)', async () => {
      const { user, trigger } = setup({ title: 'Échec de l’envoi', variant: 'danger' });
      await user.click(trigger);
      const alert = within(region()).getByRole('alert');
      expect(alert).toHaveTextContent('Erreur : Échec de l’envoi');
      expect(alert).toHaveAttribute('aria-atomic', 'false');
      expect(within(region()).getByRole('status')).toBeEmptyDOMElement();
    });

    it('deux toasts simultanés coexistent (pas d’écrasement)', async () => {
      const { user, trigger } = setup({ title: 'Enregistré' });
      await user.click(trigger);
      await user.click(trigger);
      expect(within(region()).getAllByRole('button', { name: 'Fermer la notification' })).toHaveLength(2);
    });
  });

  describe('durée (WCAG 2.2.1)', () => {
    it('se ferme seul après la durée', async () => {
      const { user, trigger } = setup({ title: 'Enregistré' }, 10000);
      await user.click(trigger);
      advance(9000);
      expect(region()).toHaveTextContent('Enregistré');
      advance(1500);
      expect(region()).not.toHaveTextContent('Enregistré');
    });

    it('le minuteur s’arrête au survol et reprend où il en était', async () => {
      // Marges d'une seconde : shouldAdvanceTime laisse aussi passer le temps réel.
      const { user, trigger } = setup({ title: 'Enregistré' }, 10000);
      await user.click(trigger);
      advance(5000);
      await user.hover(region());
      advance(60000);
      expect(region()).toHaveTextContent('Enregistré');
      await user.unhover(region());
      advance(4000);
      expect(region()).toHaveTextContent('Enregistré');
      advance(1500);
      expect(region()).not.toHaveTextContent('Enregistré');
    });

    it('le minuteur s’arrête tant que le focus est dans les notifications', async () => {
      const { user, trigger } = setup({ title: 'Enregistré' }, 3000);
      await user.click(trigger);
      await user.keyboard('{F8}');
      advance(60000);
      expect(region()).toHaveTextContent('Enregistré');
    });

    it.each<[string, ToastOptions]>([
      ['une erreur', { title: 'Échec', variant: 'danger', duration: 1000 }],
      ['un toast avec action', { title: 'Supprimé', action: { label: 'Annuler', onClick: () => {} }, duration: 1000 }],
      ['duration: null', { title: 'Brouillon', duration: null }],
    ])('%s ne disparaît jamais seul', async (_, options) => {
      const { user, trigger } = setup(options);
      await user.click(trigger);
      advance(60000);
      expect(region()).toHaveTextContent(options.title);
    });
  });

  describe('clavier et focus', () => {
    it('ne vole pas le focus à l’apparition (WCAG 2.4.3)', async () => {
      const { user, trigger } = setup({ title: 'Enregistré' });
      await user.click(trigger);
      expect(trigger).toHaveFocus();
    });

    it('F8 amène le focus dans les notifications ; sans toast, F8 ne fait rien', async () => {
      const { user, trigger } = setup({ title: 'Supprimé', action: { label: 'Annuler', onClick: () => {} } });
      trigger.focus();
      await user.keyboard('{F8}');
      expect(trigger).toHaveFocus();
      await user.click(trigger);
      await user.keyboard('{F8}');
      expect(screen.getByRole('button', { name: 'Annuler' })).toHaveFocus();
      await user.tab();
      expect(screen.getByRole('button', { name: 'Fermer la notification' })).toHaveFocus();
    });

    it('Échap ferme le toast et rend le focus à l’élément d’origine', async () => {
      const { user, trigger } = setup({ title: 'Échec', variant: 'danger' });
      await user.click(trigger);
      await user.keyboard('{F8}');
      await user.keyboard('{Escape}');
      expect(region()).not.toHaveTextContent('Échec');
      expect(trigger).toHaveFocus();
    });

    it('fermer un toast au clavier passe le focus au toast suivant s’il en reste', async () => {
      const { user, trigger } = setup({ title: 'Brouillon', duration: null });
      await user.click(trigger);
      await user.click(trigger);
      await user.keyboard('{F8}');
      await user.keyboard('{Enter}'); // bouton Fermer du premier toast
      const close = within(region()).getAllByRole('button', { name: 'Fermer la notification' });
      expect(close).toHaveLength(1);
      expect(close[0]).toHaveFocus();
    });

    it('le bouton d’action exécute l’action puis ferme le toast', async () => {
      const onClick = vi.fn();
      const { user, trigger } = setup({ title: 'Supprimé', action: { label: 'Annuler', onClick } });
      await user.click(trigger);
      await user.keyboard('{F8}');
      await user.keyboard('{Enter}');
      expect(onClick).toHaveBeenCalledTimes(1);
      expect(region()).not.toHaveTextContent('Supprimé');
      expect(trigger).toHaveFocus();
    });
  });

  it('useToast hors d’un ToastProvider lève une erreur explicite', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => render(<Trigger options={{ title: 'x' }} />)).toThrow('ToastProvider');
    vi.mocked(console.error).mockRestore();
  });
});
