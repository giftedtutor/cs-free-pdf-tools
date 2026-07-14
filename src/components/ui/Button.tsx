'use client';

import Link from 'next/link';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'outline';
type Size = 'md' | 'lg';

type BaseProps = {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
  fullWidth?: boolean;
};

type ButtonAsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsLink = BaseProps & {
  href: string;
  onClick?: never;
  disabled?: never;
  type?: never;
};

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-[var(--primary)] text-white hover:bg-[var(--primary-dark)] shadow-md shadow-indigo-300/40 border border-[var(--primary-dark)]',
  secondary:
    'border border-[var(--border)] bg-white text-[var(--text)] hover:border-[var(--primary)] hover:text-[var(--primary)]',
  outline:
    'border-2 border-[var(--primary)] bg-[var(--primary-tint)] text-[var(--primary)] hover:bg-[var(--primary)] hover:text-white',
};

const sizeClasses: Record<Size, string> = {
  md: 'px-8 py-3.5 text-sm',
  lg: 'px-10 py-4 text-base',
};

function buttonClassName(
  variant: Variant,
  size: Size,
  fullWidth: boolean,
  className?: string,
) {
  return [
    'inline-flex items-center justify-center gap-2 rounded-lg font-bold uppercase tracking-wide transition disabled:cursor-not-allowed disabled:opacity-50',
    variantClasses[variant],
    sizeClasses[size],
    fullWidth ? 'w-full' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');
}

export function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    size = 'md',
    children,
    className,
    fullWidth = false,
  } = props;

  if ('href' in props && props.href) {
    return (
      <Link href={props.href} className={buttonClassName(variant, size, fullWidth, className)}>
        {children}
      </Link>
    );
  }

  const { onClick, disabled, type = 'button' } = props as ButtonAsButton;

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={buttonClassName(variant, size, fullWidth, className)}
    >
      {children}
    </button>
  );
}
