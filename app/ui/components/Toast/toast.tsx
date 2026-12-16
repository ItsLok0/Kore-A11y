'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCheckCircle,
  faTimesCircle,
  faTriangleExclamation,
  faInfoCircle,
  faXmark,
  type IconDefinition,
} from '@fortawesome/free-solid-svg-icons';
import { cn } from '@/lib/utils';
import { Button } from '@/app/ui/components/Button/button';

export type ToastVariant = 'success' | 'info' | 'warning' | 'danger';

export interface ToastOptions {
  title: string;
  description?: string;
  variant?: ToastVariant;
  /** Bouton d'action (ex. « Annuler »). Un toast avec action ne disparaît jamais seul. */
  action?: { label: string; onClick: () => void };
  /** Durée en ms avant fermeture automatique ; `null` = reste jusqu'à fermeture. */
  duration?: number | null;
}

interface ToastItemData extends ToastOptions {
  id: number;
  variant: ToastVariant;
}

interface ToastContextValue {
  toast: (options: ToastOptions) => number;
  dismiss: (id: number) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

const variantConfig: Record<ToastVariant, { icon: IconDefinition; iconClass: string; border: string; prefix: string }> = {
  success: { icon: faCheckCircle, iconClass: 'text-success', border: 'border-l-success', prefix: 'Succès' },
  info: { icon: faInfoCircle, iconClass: 'text-info', border: 'border-l-info', prefix: 'Information' },
  warning: { icon: faTriangleExclamation, iconClass: 'text-warning', border: 'border-l-warning', prefix: 'Avertissement' },
  danger: { icon: faTimesCircle, iconClass: 'text-danger', border: 'border-l-danger', prefix: 'Erreur' },
};

const FOCUSABLE = 'button:not([disabled]), a[href]';

/**
 * Un toast d'erreur ou avec action ne disparaît jamais seul (WCAG 2.2.1, APG Alert) :
 * l'utilisateur doit avoir le temps de le lire et d'atteindre l'action au clavier.
 */
export function isPersistent(t: Pick<ToastOptions, 'variant' | 'action' | 'duration'>) {
  return t.variant === 'danger' || t.action != null || t.duration === null;
}

/** Ferme le toast après `duration` ms ; le minuteur s'arrête pendant la pause et reprend où il en était. */
function useAutoDismiss(duration: number | null, paused: boolean, onExpire: () => void) {
  const remaining = useRef(duration);

  useEffect(() => {
    if (remaining.current == null || paused) return;
    const start = Date.now();
    const timer = setTimeout(onExpire, remaining.current);
    return () => {
      clearTimeout(timer);
      if (remaining.current != null) remaining.current -= Date.now() - start;
    };
  }, [paused, onExpire]);
}

function ToastItem({
  toast,
  paused,
  defaultDuration,
  onDismiss,
}: {
  toast: ToastItemData;
  paused: boolean;
  defaultDuration: number;
  onDismiss: (id: number) => void;
}) {
  const { id, title, description, variant, action } = toast;
  const config = variantConfig[variant];
  const close = useCallback(() => onDismiss(id), [onDismiss, id]);
  useAutoDismiss(isPersistent(toast) ? null : (toast.duration ?? defaultDuration), paused, close);

  return (
    <div
      data-toast-id={id}
      className={cn(
        'pointer-events-auto flex items-start gap-3 rounded-lg border border-l-4 border-ghost-active bg-bg-surface p-4 text-text-primary shadow-lg',
        'motion-safe:animate-toast-in',
        config.border,
      )}
    >
      <FontAwesomeIcon icon={config.icon} className={cn('mt-1 h-4 w-4 shrink-0', config.iconClass)} aria-hidden="true" />
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <p className="font-semibold leading-snug">
          {/* Le type n'est pas porté par la couleur seule (WCAG 1.4.1) */}
          <span className="sr-only">{config.prefix} : </span>
          {title}
        </p>
        {description && <p className="text-sm text-text-secondary">{description}</p>}
        {action && (
          <Button
            variant="outline"
            size="sm"
            className="self-start"
            onClick={() => {
              action.onClick();
              close();
            }}
          >
            {action.label}
          </Button>
        )}
      </div>
      <button
        type="button"
        aria-label="Fermer la notification"
        onClick={close}
        className="-m-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-text-secondary hover:bg-ghost-hover focus-visible:shadow-(--focus-ring) focus-visible:outline-none"
      >
        <FontAwesomeIcon icon={faXmark} className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}

/**
 * Fournit `useToast()` et affiche les toasts dans deux régions live dédiées.
 * Les régions existent dès le rendu (vides) : un lecteur d'écran n'annonce de façon fiable
 * que les ajouts dans une région déjà présente dans le DOM.
 */
export function ToastProvider({
  children,
  duration = 6000,
}: {
  children: React.ReactNode;
  /** Durée par défaut des toasts non persistants, en ms. */
  duration?: number;
}) {
  const [toasts, setToasts] = useState<ToastItemData[]>([]);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const regionRef = useRef<HTMLElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const nextId = useRef(0);

  const toast = useCallback((options: ToastOptions) => {
    const id = ++nextId.current;
    setToasts((list) => [...list, { ...options, id, variant: options.variant ?? 'info' }]);
    return id;
  }, []);

  const dismiss = useCallback((id: number) => {
    const region = regionRef.current;
    const el = region?.querySelector<HTMLElement>(`[data-toast-id="${id}"]`);
    // Si le focus est dans le toast fermé, on le déplace avant qu'il ne disparaisse avec lui (WCAG 2.4.3).
    if (region && el?.contains(document.activeElement)) {
      const others = Array.from(region.querySelectorAll<HTMLElement>('[data-toast-id]')).filter((t) => t !== el);
      const next = others[0]?.querySelector<HTMLElement>(FOCUSABLE);
      const back = returnFocus.current?.isConnected ? returnFocus.current : null;
      if (next) next.focus();
      else if (back) back.focus();
      else (document.activeElement as HTMLElement).blur();
      if (!next) {
        returnFocus.current = null;
        setFocused(false);
      }
    }
    setToasts((list) => list.filter((t) => t.id !== id));
  }, []);

  // F8 : aller aux notifications depuis n'importe où dans la page, sans les tabuler toutes.
  // Échap : fermer le toast qui contient le focus. Écouté sur document plutôt que sur le toast,
  // pour ne pas poser de gestionnaire clavier sur un élément non interactif.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const region = regionRef.current;
      if (e.key === 'Escape') {
        const current = document.activeElement?.closest<HTMLElement>('[data-toast-id]');
        if (current && region?.contains(current)) dismiss(Number(current.dataset.toastId));
        return;
      }
      if (e.key !== 'F8') return;
      const target = region?.querySelector<HTMLElement>(FOCUSABLE);
      if (!region || !target) return;
      e.preventDefault();
      if (!region.contains(document.activeElement)) returnFocus.current = document.activeElement as HTMLElement;
      target.focus();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [dismiss]);

  const value = useMemo(() => ({ toast, dismiss }), [toast, dismiss]);
  const paused = hovered || focused;
  const render = (list: ToastItemData[]) =>
    list.map((t) => (
      <ToastItem key={t.id} toast={t} paused={paused} defaultDuration={duration} onDismiss={dismiss} />
    ));

  return (
    <ToastContext.Provider value={value}>
      {children}
      <section
        ref={regionRef}
        aria-label="Notifications (F8)"
        aria-keyshortcuts="F8"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={(e) => {
          setFocused(true);
          const from = e.relatedTarget as HTMLElement | null;
          if (from && !e.currentTarget.contains(from)) returnFocus.current = from;
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false);
        }}
        className="pointer-events-none fixed inset-x-4 bottom-4 z-50 flex flex-col gap-2 sm:left-auto sm:w-96"
      >
        {/* Erreurs : interrompent la lecture. aria-atomic=false pour ne lire que le toast ajouté. */}
        <div role="alert" aria-atomic="false" className="flex flex-col gap-2">
          {render(toasts.filter((t) => t.variant === 'danger'))}
        </div>
        {/* Le reste : lu quand le lecteur d'écran a fini sa phrase. */}
        <div role="status" aria-atomic="false" className="flex flex-col gap-2">
          {render(toasts.filter((t) => t.variant !== 'danger'))}
        </div>
      </section>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast doit être utilisé dans un <ToastProvider>.');
  return ctx;
}
