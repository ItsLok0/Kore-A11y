'use client';

import { useId, forwardRef } from 'react';
import { cn } from '@/lib/utils';
import { Text } from '@/app/ui/components/text';
import React from 'react';

export interface SwitchProps
    extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'role' | 'size'> {
    /** Nom accessible. Ne doit pas changer avec l'état (règle APG). */
    label: string;
    description?: string;
}

/**
 * Interrupteur on/off (pattern APG Switch, variante « input checkbox »).
 * L'input natif garde le clavier (Espace), l'état coché et le formulaire ;
 * `role="switch"` change seulement l'annonce : « activé / désactivé ».
 */
export const Switch = forwardRef<HTMLInputElement, SwitchProps>(
    ({ label, description, className, id: idProp, disabled, ...props }, ref) => {
        const generatedId = useId();
        const id = idProp ?? generatedId;
        const descId = `${id}-desc`;

        return (
            <div className={cn('flex items-start gap-3', className)}>
                {/* Zone de 44 × 24 px : l'input transparent la couvre entièrement (cible 2.5.8) */}
                <span className="relative inline-flex h-6 w-11 shrink-0">
                    <input
                        ref={ref}
                        id={id}
                        type="checkbox"
                        role="switch"
                        disabled={disabled}
                        aria-describedby={description ? descId : undefined}
                        className="peer absolute inset-0 z-10 m-0 h-full w-full cursor-pointer appearance-none rounded-full p-0 opacity-0 disabled:cursor-not-allowed"
                        {...props}
                    />
                    {/* Rail : bordure grise (4,8:1 sur blanc) puis fond primaire une fois activé */}
                    <span
                        aria-hidden="true"
                        className={cn(
                            'pointer-events-none h-full w-full rounded-full border-2 border-secondary bg-bg-surface transition-colors motion-reduce:transition-none',
                            'peer-checked:border-primary peer-checked:bg-primary',
                            'peer-focus-visible:shadow-(--focus-ring) peer-disabled:opacity-60',
                            'forced-color-adjust-none forced-colors:border-[CanvasText] forced-colors:bg-[Canvas] forced-colors:peer-checked:border-[Highlight] forced-colors:peer-checked:bg-[Highlight]',
                        )}
                    />
                    {/* Pastille : la position (gauche / droite) porte l'état, pas seulement la couleur */}
                    <span
                        aria-hidden="true"
                        data-testid="switch-thumb"
                        className={cn(
                            'pointer-events-none absolute left-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-secondary text-primary transition-transform motion-reduce:transition-none',
                            'peer-checked:translate-x-5 peer-checked:bg-bg-surface peer-checked:*:block peer-disabled:opacity-60',
                            'forced-color-adjust-none forced-colors:bg-[CanvasText] forced-colors:text-[Highlight] forced-colors:peer-checked:bg-[HighlightText]',
                        )}
                    >
                        <svg viewBox="0 0 12 12" className="hidden h-2.5 w-2.5" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M2.5 6.5 5 9l4.5-6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </span>
                </span>

                <div className="flex flex-col">
                    <label
                        htmlFor={id}
                        className={cn(
                            'text-sm font-medium leading-6 text-text-primary',
                            disabled ? 'cursor-not-allowed text-text-muted' : 'cursor-pointer',
                        )}
                    >
                        {label}
                    </label>
                    {description && (
                        <Text id={descId} as="span" className="text-sm leading-5 text-text-secondary">
                            {description}
                        </Text>
                    )}
                </div>
            </div>
        );
    },
);

Switch.displayName = 'Switch';
