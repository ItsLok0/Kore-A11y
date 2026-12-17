import { cn } from '@/lib/utils';
import { forwardRef, useId } from 'react';
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronDown } from '@fortawesome/free-solid-svg-icons';
import { Text } from '@/app/ui/components/text';

type SelectSize = 'sm' | 'md' | 'lg';

export interface SelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'size' | 'multiple'> {
    label: string;
    /** Première option vide (« Choisir… »). Avec `required`, le formulaire refuse cette option. */
    placeholder?: string;
    error?: boolean;
    errorMessage?: string;
    description?: string;
    size?: SelectSize;
    /** Les options : éléments natifs `<option>` et `<optgroup>`. */
    children: React.ReactNode;
}

const sizeStyles: Record<SelectSize, string> = {
    sm: 'h-8 pl-2.5 pr-8 text-sm',
    md: 'h-10 pl-3 pr-10 text-base',
    lg: 'h-12 pl-4 pr-12 text-lg',
};

const iconSizeStyles: Record<SelectSize, string> = {
    sm: 'right-2.5 h-3 w-3',
    md: 'right-3 h-3.5 w-3.5',
    lg: 'right-4 h-4 w-4',
};

const labelSizeStyles: Record<SelectSize, string> = {
    sm: 'text-xs font-medium',
    md: 'text-sm font-medium',
    lg: 'text-base font-medium',
};

const helperSizeStyles: Record<SelectSize, string> = {
    sm: 'text-xs',
    md: 'text-xs',
    lg: 'text-sm',
};

// Mêmes bordure, rayon et fond que l'Input (globals.css : bordure 1px secondary sur input/textarea).
const baseSelectStyles = [
    'w-full appearance-none rounded-md border border-secondary',
    'bg-bg-surface text-text-primary',
    'transition-colors duration-200',
    'disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-ghost-hover',
].join(' ');

/**
 * Liste déroulante native stylée. Le `<select>` natif apporte gratuitement le rôle combobox,
 * le clavier (flèches, Début, Fin, saisie de lettres, Alt+Flèche bas), la liste plein écran
 * sur mobile et l'annonce par les lecteurs d'écran : aucune ARIA à recréer.
 */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(
    (
        {
            id,
            label,
            className,
            placeholder,
            error = false,
            errorMessage = 'Ce champ est obligatoire',
            description,
            size = 'md',
            required,
            children,
            ...props
        }, ref
    ) => {
        const generatedId = useId();
        const selectId = id ?? generatedId;
        const errorId = `${selectId}-error`;
        const descId = `${selectId}-desc`;
        const describedBy = [
            description ? descId : null,
            error ? errorId : null,
        ]
        .filter(Boolean)
        .join(' ') || undefined;

        return (
            <div className="flex w-full flex-col gap-1.5">
                <Text
                    as="label"
                    htmlFor={selectId}
                    className={cn('select-none', labelSizeStyles[size])}
                >
                    {label}
                    {required && (
                        <Text as="span" aria-hidden="true">
                            *
                        </Text>
                    )}
                </Text>

                <div className="relative">
                    <select
                        ref={ref}
                        id={selectId}
                        name={props.name ?? selectId}
                        className={cn(
                            baseSelectStyles,
                            sizeStyles[size],
                            error && 'error border-danger text-danger',
                            className,
                        )}
                        aria-describedby={describedBy}
                        aria-invalid={!!error}
                        required={required}
                        {...props}
                    >
                        {placeholder !== undefined && <option value="">{placeholder}</option>}
                        {children}
                    </select>
                    {/* appearance-none retire la flèche native : on la redessine, décorative */}
                    <FontAwesomeIcon
                        icon={faChevronDown}
                        aria-hidden="true"
                        className={cn(
                            'pointer-events-none absolute top-1/2 -translate-y-1/2',
                            iconSizeStyles[size],
                            error ? 'text-danger' : 'text-text-secondary',
                        )}
                    />
                </div>

                {/* Même structure que l'Input : description masquée visuellement en erreur, message en role="alert" */}
                <div aria-live="polite" aria-atomic="true">
                    {description && (
                        <Text
                            as="p"
                            id={descId}
                            className={cn('text-text-secondary', helperSizeStyles[size], error && 'sr-only')}
                        >
                            {description}
                        </Text>
                    )}
                    {error && (
                        <Text
                            as="p"
                            id={errorId}
                            role="alert"
                            className={cn('text-danger', helperSizeStyles[size])}
                        >
                            {errorMessage}
                        </Text>
                    )}
                </div>
            </div>
        );
    }
);

Select.displayName = 'Select';
