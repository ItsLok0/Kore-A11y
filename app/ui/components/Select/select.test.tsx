import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'vitest-axe';
import { Select } from './select';

const fruits = (
  <>
    <option value="pomme">Pomme</option>
    <option value="poire">Poire</option>
    <option value="kiwi">Kiwi</option>
  </>
);

describe('Select', () => {
  describe('axe', () => {
    it.each([
      ['par défaut', {}],
      ['en erreur', { error: true, errorMessage: 'Choisissez un fruit' }],
      ['désactivé', { disabled: true }],
      ['avec description et placeholder', { description: 'Un seul choix', placeholder: 'Choisir…' }],
    ])('aucune violation %s', async (_, props) => {
      const { container } = render(<Select label="Fruit" {...props}>{fruits}</Select>);
      expect(await axe(container)).toHaveNoViolations();
    });

    it('aucune violation avec des groupes d’options', async () => {
      const { container } = render(
        <Select label="Ville">
          <optgroup label="France">
            <option>Lyon</option>
          </optgroup>
          <optgroup label="Belgique">
            <option>Liège</option>
          </optgroup>
        </Select>,
      );
      expect(await axe(container)).toHaveNoViolations();
      expect(screen.getByRole('group', { name: 'Belgique' })).toBeInTheDocument();
    });
  });

  describe('nom accessible et ARIA', () => {
    it('est un combobox natif nommé par son label', () => {
      render(<Select label="Fruit">{fruits}</Select>);
      const select = screen.getByRole('combobox', { name: 'Fruit' });
      expect(select.tagName).toBe('SELECT');
      expect(screen.getAllByRole('option')).toHaveLength(3);
    });

    it('relie la description via aria-describedby', () => {
      render(<Select label="Fruit" description="Un seul choix">{fruits}</Select>);
      expect(screen.getByRole('combobox', { name: 'Fruit' })).toHaveAccessibleDescription('Un seul choix');
    });

    it('en erreur : aria-invalid, message role="alert" relié au champ', () => {
      render(
        <Select label="Fruit" error errorMessage="Choisissez un fruit">
          {fruits}
        </Select>,
      );
      const select = screen.getByRole('combobox', { name: 'Fruit' });
      expect(select).toHaveAttribute('aria-invalid', 'true');
      expect(screen.getByRole('alert')).toHaveTextContent('Choisissez un fruit');
      expect(select).toHaveAccessibleDescription('Choisissez un fruit');
    });

    it('hors erreur : aria-invalid="false" et pas de message', () => {
      render(<Select label="Fruit">{fruits}</Select>);
      expect(screen.getByRole('combobox')).toHaveAttribute('aria-invalid', 'false');
      expect(screen.queryByRole('alert')).toBeNull();
    });

    it('requis : attribut required natif, astérisque masqué aux lecteurs d’écran', () => {
      render(<Select label="Fruit" required>{fruits}</Select>);
      expect(screen.getByRole('combobox', { name: 'Fruit' })).toBeRequired();
      expect(screen.getByText('*')).toHaveAttribute('aria-hidden', 'true');
    });

    it('placeholder : option vide sélectionnée, refusée par la validation si requis', () => {
      render(<Select label="Fruit" placeholder="Choisir…" required defaultValue="">{fruits}</Select>);
      const select = screen.getByRole<HTMLSelectElement>('combobox');
      expect(select).toHaveDisplayValue('Choisir…');
      expect(select.checkValidity()).toBe(false);
    });

    it('la flèche est décorative', () => {
      const { container } = render(<Select label="Fruit">{fruits}</Select>);
      expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
    });
  });

  describe('clavier', () => {
    it('Tab atteint la liste, la sélection change la valeur', async () => {
      const user = userEvent.setup();
      const onChange = vi.fn();
      render(<Select label="Fruit" onChange={onChange}>{fruits}</Select>);
      await user.tab();
      const select = screen.getByRole('combobox', { name: 'Fruit' });
      expect(select).toHaveFocus();
      await user.selectOptions(select, 'Kiwi');
      expect(select).toHaveValue('kiwi');
      expect(onChange).toHaveBeenCalledTimes(1);
    });

    it('désactivé : sauté par Tab', async () => {
      const user = userEvent.setup();
      render(
        <>
          <Select label="Fruit" disabled>{fruits}</Select>
          <button>Suivant</button>
        </>,
      );
      await user.tab();
      expect(screen.getByRole('button', { name: 'Suivant' })).toHaveFocus();
    });
  });
});
