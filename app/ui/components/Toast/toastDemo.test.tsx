import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'vitest-axe';
import { ToastProvider } from './toast';
import { ToastActionDemo } from './toastDemo';

describe('Démo Toast avec action', () => {
  it('supprimer place le focus sur la ligne suivante, Annuler rétablit le fichier', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <ToastProvider>
        <ToastActionDemo />
      </ToastProvider>,
    );
    await user.click(screen.getByRole('button', { name: 'Supprimer Rapport mensuel.pdf' }));

    // Le bouton cliqué a disparu : le focus n'est pas perdu (WCAG 2.4.3)
    expect(screen.getByRole('button', { name: 'Supprimer Facture 2026-12.pdf' })).toHaveFocus();
    const region = screen.getByRole('region', { name: 'Notifications (F8)' });
    expect(within(region).getByRole('status')).toHaveTextContent('Succès : « Rapport mensuel.pdf » supprimé');
    expect(await axe(container)).toHaveNoViolations();

    await user.keyboard('{F8}{Enter}');
    expect(screen.getByRole('button', { name: 'Supprimer Rapport mensuel.pdf' })).toBeInTheDocument();
    expect(within(region).getByRole('status')).toBeEmptyDOMElement();
  });
});
