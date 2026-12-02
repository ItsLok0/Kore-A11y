import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'vitest-axe';
import { faCheckCircle, faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { Heading } from './heading';
import { Text } from './text';
import { Badge } from './badge';
import { Card } from './Card/card';
import { ButtonLink } from './Button/buttonlink';
import SkipLink from '@/app/layout/skip-link';

describe('Heading', () => {
  it('rend le bon niveau de titre, indépendamment du style visuel', async () => {
    const { container } = render(<Heading as="h2" level={5}>Titre</Heading>);
    expect(screen.getByRole('heading', { level: 2, name: 'Titre' })).toBeInTheDocument();
    expect(await axe(container)).toHaveNoViolations();
  });

  it.each([1, 2, 3, 4, 5, 6] as const)('as="h%i" donne un titre de ce niveau, quel que soit le style', (n) => {
    render(<Heading as={`h${n}` as 'h1'} level={n === 6 ? 1 : 6}>Titre</Heading>);
    expect(screen.getByRole('heading', { level: n, name: 'Titre' })).toBeInTheDocument();
  });

  it('level ne change que le style : un h3 avec level={1} garde le niveau 3', () => {
    render(<Heading as="h3" level={1}>Titre</Heading>);
    const heading = screen.getByRole('heading', { level: 3 });
    expect(heading).toHaveClass('text-4xl');
  });

  it('as="span" ne crée pas de titre dans le plan du document', () => {
    render(<Heading as="span">Titre visuel</Heading>);
    expect(screen.queryByRole('heading')).not.toBeInTheDocument();
    expect(screen.getByText('Titre visuel').tagName).toBe('SPAN');
  });
});

describe('Text', () => {
  it('peut servir de label relié à un champ (htmlFor)', async () => {
    const { container } = render(
      <>
        <Text as="label" htmlFor="x">Prénom</Text>
        <input id="x" />
      </>,
    );
    expect(screen.getByLabelText('Prénom')).toBeInTheDocument();
    expect(await axe(container)).toHaveNoViolations();
  });

  it('choisit une balise par défaut selon la variante, et `as` la remplace sans changer le style', () => {
    render(
      <>
        <Text variant="body">corps</Text>
        <Text variant="lead">intro</Text>
        <Text variant="small">petit</Text>
        <Text variant="caption">légende</Text>
        <Text variant="code">code</Text>
        <Text variant="caption" as="figcaption">figure</Text>
      </>,
    );
    expect(screen.getByText('corps').tagName).toBe('P');
    expect(screen.getByText('intro').tagName).toBe('P');
    expect(screen.getByText('petit').tagName).toBe('P');
    expect(screen.getByText('légende').tagName).toBe('SPAN');
    expect(screen.getByText('code').tagName).toBe('CODE');
    const figure = screen.getByText('figure');
    expect(figure.tagName).toBe('FIGCAPTION');
    expect(figure).toHaveClass('uppercase'); // le style de la variante caption est conservé
  });
});

describe('Badge', () => {
  it('n’a aucune violation (avec texte, avec icône + texte, icône seule avec srText)', async () => {
    const { container } = render(
      <>
        <Badge variant="success">Validé</Badge>
        <Badge variant="info" icon={faCheckCircle}>Info</Badge>
        <Badge variant="danger" icon={faCheckCircle} srText="Erreur" />
      </>,
    );
    expect(await axe(container)).toHaveNoViolations();
    expect(screen.getByText('Erreur')).toBeInTheDocument();
  });

  it('ne dépend pas de la couleur seule : le sens est porté par du texte', () => {
    render(<Badge variant="danger">Refusé</Badge>);
    expect(screen.getByText('Refusé')).toBeVisible();
  });
});

describe('Badge, rôle et texte pour les lecteurs d’écran', () => {
  it('expose un rôle status, masque l’icône et remplace le texte par srText', () => {
    render(
      <Badge variant="danger" icon={faCheckCircle} srText="Paiement refusé" />,
    );
    const badge = screen.getByRole('status');
    expect(badge).toHaveTextContent('Paiement refusé');
    expect(badge.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });

  it('lit un préfixe en français par défaut, pour chaque variante', () => {
    render(
      <>
        <Badge variant="neutral">A</Badge>
        <Badge variant="success">B</Badge>
        <Badge variant="danger">C</Badge>
        <Badge variant="warning">D</Badge>
        <Badge variant="info">E</Badge>
      </>,
    );
    const texts = screen.getAllByRole('status').map((el) => el.querySelector('.sr-only')?.textContent);
    expect(texts).toEqual([
      'Neutre : A',
      'Succès : B',
      'Erreur : C',
      'Avertissement : D',
      'Information : E',
    ]);
  });

  it('lit le texte des enfants même s’ils contiennent des éléments, des nombres ou plusieurs nœuds', () => {
    render(
      <>
        <Badge variant="success"><strong>Validé</strong></Badge>
        <Badge variant="info">{3} <em>nouveaux</em> messages</Badge>
      </>,
    );
    const texts = screen.getAllByRole('status').map((el) => el.querySelector('.sr-only')?.textContent);
    expect(texts).toEqual(['Succès : Validé', 'Information : 3 nouveaux messages']);
  });

  it('masque le texte visible aux lecteurs d’écran au profit du texte sr-only', () => {
    render(<Badge variant="success">Validé</Badge>);
    expect(screen.getByText('Validé')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByRole('status')).toHaveTextContent('Validé');
  });
});

describe('Card', () => {
  it('n’a aucune violation (statique et cliquable) et utilise un titre', async () => {
    const { container } = render(
      <>
        <Card title="Statique"><p>Contenu</p></Card>
        <Card title="Lien" href="/page"><p>Contenu</p></Card>
      </>,
    );
    expect(await axe(container)).toHaveNoViolations();
    expect(screen.getByRole('heading', { name: 'Lien' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Lien' })).toHaveAttribute('href', '/page');
  });
  it('place le lien dans le titre et respecte titleLevel', () => {
    render(<Card title="Niveau 2" titleLevel="h2" href="/p"><p>Contenu</p></Card>);
    const heading = screen.getByRole('heading', { level: 2, name: 'Niveau 2' });
    expect(heading).toContainElement(screen.getByRole('link', { name: 'Niveau 2' }));
  });

  it('au clavier : un seul arrêt pour une carte avec lien, aucun pour une carte statique', async () => {
    const user = userEvent.setup();
    render(
      <>
        <Card title="Statique"><p>Contenu</p></Card>
        <Card title="Lien" href="/page"><p>Contenu</p></Card>
      </>,
    );
    await user.tab();
    expect(screen.getByRole('link', { name: 'Lien' })).toHaveFocus();
    await user.tab();
    expect(document.body).toHaveFocus();
  });
});

describe('ButtonLink', () => {
  it('n’a aucune violation (texte, icône seule nommée, lien externe)', async () => {
    const { container } = render(
      <>
        <ButtonLink href="/a">Page A</ButtonLink>
        <ButtonLink href="/b" iconOnly={faEnvelope} ariaLabel="Écrire" />
        <ButtonLink href="https://example.com" external>Site</ButtonLink>
      </>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('annonce l’ouverture dans un nouvel onglet pour un lien externe', () => {
    render(<ButtonLink href="https://example.com" external>Site</ButtonLink>);
    const link = screen.getByRole('link', { name: /Site/ });
    expect(link).toHaveAccessibleName('Site (ouvre dans un nouvel onglet)');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });
});

describe('SkipLink', () => {
  it('propose un lien d’évitement vers le contenu principal', async () => {
    const { container } = render(<SkipLink />);
    expect(screen.getByRole('link', { name: 'Aller au contenu principal' })).toHaveAttribute('href', '#main-content');
    expect(await axe(container, { rules: { region: { enabled: false } } })).toHaveNoViolations();
  });
});
