import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'vitest-axe';
import { Switch } from './switch';

describe('Switch', () => {
  it('n’a aucune violation axe, désactivé, activé, avec description et indisponible', async () => {
    const { container } = render(
      <>
        <Switch label="Wi-Fi" />
        <Switch label="Bluetooth" defaultChecked />
        <Switch label="Mode avion" description="Coupe toutes les connexions." />
        <Switch label="Données mobiles" disabled />
      </>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('expose le rôle switch, nommé par son label, avec l’état coché', () => {
    render(<Switch label="Notifications" defaultChecked />);
    const sw = screen.getByRole('switch', { name: 'Notifications' });
    expect(sw).toBeChecked();
    // Variante input : l'état vient de `checked`, pas d'aria-checked à maintenir (APG)
    expect(sw).not.toHaveAttribute('aria-checked');
  });

  it('se bascule à la barre d’espace sans changer de nom', async () => {
    const user = userEvent.setup();
    render(<Switch label="Mode sombre" />);
    const sw = screen.getByRole('switch', { name: 'Mode sombre' });

    await user.tab();
    expect(sw).toHaveFocus();
    await user.keyboard(' ');
    expect(sw).toBeChecked();
    // Règle APG : le label ne doit pas changer avec l'état
    expect(sw).toHaveAccessibleName('Mode sombre');
    await user.keyboard(' ');
    expect(sw).not.toBeChecked();
  });

  it('se bascule au clic sur le label et appelle onChange', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Switch label="Son" onChange={onChange} />);

    await user.click(screen.getByText('Son'));
    expect(screen.getByRole('switch', { name: 'Son' })).toBeChecked();
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('relie la description au switch via aria-describedby', () => {
    render(<Switch label="Localisation" description="Utilisée pour la météo locale." />);
    const sw = screen.getByRole('switch', { name: 'Localisation' });
    // La description ne doit pas entrer dans le nom (elle est hors du label)
    expect(sw).toHaveAccessibleName('Localisation');
    expect(sw).toHaveAccessibleDescription('Utilisée pour la météo locale.');
  });

  it('désactivé : hors de l’ordre de tabulation et non basculable', async () => {
    const user = userEvent.setup();
    render(
      <>
        <Switch label="Indisponible" disabled />
        <Switch label="Disponible" />
      </>,
    );
    const off = screen.getByRole('switch', { name: 'Indisponible' });
    expect(off).toBeDisabled();

    await user.tab();
    expect(screen.getByRole('switch', { name: 'Disponible' })).toHaveFocus();
    await user.click(screen.getByText('Indisponible'));
    expect(off).not.toBeChecked();
  });

  it('dans un fieldset, le groupe est nommé par sa légende (APG)', async () => {
    const { container } = render(
      <fieldset>
        <legend>Éclairage</legend>
        <Switch label="Lampe" />
        <Switch label="Plafonnier" />
      </fieldset>,
    );
    const group = screen.getByRole('group', { name: 'Éclairage' });
    expect(group).toContainElement(screen.getByRole('switch', { name: 'Lampe' }));
    expect(await axe(container)).toHaveNoViolations();
  });
});
