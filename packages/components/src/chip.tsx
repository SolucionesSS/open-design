import { forwardRef } from 'react';
import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode, Ref } from 'react';

import { joinClassNames } from './class-names';
import styles from './chip.module.css';

export type ChipTone = 'neutral' | 'accent' | 'success';
export type ChipSize = 'sm' | 'md';

export interface ChipProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /**
   * Render a non-interactive `<span>` (default) or an interactive `<button>`.
   * Filter/toggle chips should use `button` together with `aria-pressed`.
   */
  as?: 'span' | 'button';
  tone?: ChipTone;
  size?: ChipSize;
  /** Solid accent fill — the pressed state of a toggle chip. */
  active?: boolean;
  /** Trailing count, styled as tabular numerals. */
  count?: ReactNode;
  children?: ReactNode;
  type?: ButtonHTMLAttributes<HTMLButtonElement>['type'];
}

const toneClassNames: Record<ChipTone, string | undefined> = {
  neutral: undefined,
  accent: styles.accent,
  success: styles.success,
};

const sizeClassNames: Record<ChipSize, string | undefined> = {
  md: undefined,
  sm: styles.sm,
};

export const Chip = forwardRef<HTMLElement, ChipProps>(function Chip(
  {
    as = 'span',
    tone = 'neutral',
    size = 'md',
    active = false,
    count,
    children,
    className,
    type = 'button',
    ...props
  },
  ref,
) {
  const classNames = joinClassNames(
    styles.chip,
    sizeClassNames[size],
    toneClassNames[tone],
    active && styles.active,
    as === 'button' && styles.button,
    className,
  );

  const content = (
    <>
      {children}
      {count === undefined || count === null ? null : (
        <span className={styles.count}>{count}</span>
      )}
    </>
  );

  if (as === 'button') {
    return (
      <button ref={ref as Ref<HTMLButtonElement>} type={type} className={classNames} {...props}>
        {content}
      </button>
    );
  }

  return (
    <span ref={ref as Ref<HTMLSpanElement>} className={classNames} {...props}>
      {content}
    </span>
  );
});
