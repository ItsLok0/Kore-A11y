'use client';

import { useEffect, useRef, useState } from 'react';
import { Button } from '@/app/ui/components/Button/button';
import { Text } from '@/app/ui/components/text';
import { useToast } from './toast';

// Variantes

export function ToastVariantsDemo() {
  const { toast } = useToast();
  return (
    <div className="flex flex-wrap justify-center gap-3">
      <Button variant="success" onClick={() => toast({ variant: 'success', title: 'Profil enregistré' })}>
        Succès
      </Button>
      <Button
        variant="outline"
        onClick={() => toast({ variant: 'info', title: 'Nouvelle version disponible', description: 'Elle sera installée au prochain démarrage.' })}
      >
        Information
      </Button>
      <Button
        variant="outline"
        onClick={() => toast({ variant: 'warning', title: 'Connexion lente', description: 'Certaines images peuvent tarder à s’afficher.' })}
      >
        Avertissement
      </Button>
      <Button
        variant="danger"
        onClick={() => toast({ variant: 'danger', title: 'Échec de l’envoi', description: 'Vérifiez votre connexion puis réessayez.' })}
      >
        Erreur
      </Button>
    </div>
  );
}

// Toast avec action (annulation)

export function ToastActionDemo() {
  const { toast } = useToast();
  const [items, setItems] = useState(['Rapport mensuel.pdf', 'Facture 2026-12.pdf', 'Photo équipe.jpg']);
  const listRef = useRef<HTMLDivElement>(null);
  const focusIndex = useRef<number | null>(null);

  // Le bouton cliqué disparaît avec sa ligne : on place le focus sur la ligne suivante
  // (ou sur la liste si elle est vide) pour ne pas le perdre en haut de la page (WCAG 2.4.3).
  useEffect(() => {
    if (focusIndex.current == null) return;
    const buttons = listRef.current?.querySelectorAll<HTMLElement>('button');
    const target = buttons?.[Math.min(focusIndex.current, buttons.length - 1)] ?? listRef.current;
    target?.focus();
    focusIndex.current = null;
  }, [items]);

  const remove = (name: string) => {
    const index = items.indexOf(name);
    focusIndex.current = index;
    setItems((list) => list.filter((i) => i !== name));
    toast({
      variant: 'success',
      title: `« ${name} » supprimé`,
      action: {
        label: 'Annuler',
        onClick: () =>
          setItems((list) => (list.includes(name) ? list : [...list.slice(0, index), name, ...list.slice(index)])),
      },
    });
  };

  return (
    <div ref={listRef} tabIndex={-1} className="flex flex-col gap-3 rounded-lg">
      {items.length === 0 ? (
        <Text variant="small">Aucun fichier.</Text>
      ) : (
        <ul className="flex flex-col gap-2">
          {items.map((name) => (
            <li key={name} className="flex items-center justify-between gap-3 rounded-lg border border-border-subtle p-3">
              <Text as="span" variant="small">{name}</Text>
              <Button variant="outline" size="sm" onClick={() => remove(name)} aria-label={`Supprimer ${name}`}>
                Supprimer
              </Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// Plusieurs toasts à la suite

export function ToastBurstDemo() {
  const { toast } = useToast();
  return (
    <Button
      variant="outline"
      className="self-start"
      onClick={() => {
        toast({ variant: 'info', title: 'Import démarré' });
        toast({ variant: 'success', title: '3 fichiers importés' });
      }}
    >
      Envoyer deux toasts d’un coup
    </Button>
  );
}
