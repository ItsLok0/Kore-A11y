import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'vitest-axe';
import TextPage from './page';

describe('Démo Polymorphisme (page Text)', () => {
  it('le label est associé à une case à cocher', () => {
    render(<TextPage />);
    const checkbox = screen.getByRole('checkbox', { name: 'Cliquez-moi (Label)' });
    expect(checkbox).toBeInTheDocument();
    expect(checkbox).toHaveAttribute('id', 'demo');
  });

  it('cliquer sur le label coche la case', async () => {
    const user = userEvent.setup();
    render(<TextPage />);
    const checkbox = screen.getByRole('checkbox', { name: 'Cliquez-moi (Label)' });
    expect(checkbox).not.toBeChecked();
    await user.click(screen.getByText('Cliquez-moi (Label)'));
    expect(checkbox).toBeChecked();
  });

  it('la case est atteignable au clavier', async () => {
    const user = userEvent.setup();
    render(<TextPage />);
    const checkbox = screen.getByRole('checkbox', { name: 'Cliquez-moi (Label)' });
    checkbox.focus();
    await user.keyboard(' ');
    expect(checkbox).toBeChecked();
  });

  it('la section polymorphisme passe axe', async () => {
    render(<TextPage />);
    const section = screen.getByRole('heading', { name: 'Polymorphisme' }).closest('section');
    expect(section).not.toBeNull();
    expect(await axe(section as HTMLElement)).toHaveNoViolations();
  });
});
