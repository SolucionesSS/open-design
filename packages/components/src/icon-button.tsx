import { forwardRef } from 'react';
import type { ButtonHTMLAttributes } from 'react';

import { joinClassNames } from './class-names';
import styles from './icon-button.module.css';

export type IconButtonSize = 'sm' | 'md';
export type IconButtonTone = 'default' | 'danger';

export interface IconButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'aria-label'> {
  /**
   * Accessible name, applied as `aria-label`. Required because the button has
   * no visible text: an icon-only button without one is unreadable to
   * assistive technology. Native `aria-label` is omitted from the props type so
   * the compiler catches a missing name at the call site.
   */
  label: string;
  size?: IconButtonSize;
  tone?: IconButtonTone;
}

const sizeClassNames: Record<IconButtonSize, string | undefined> = {
  sm: styles.sm,
  md: styles.md,
};

const toneClassNames: Record<IconButtonTone, string | undefined> = {
  default: undefined,
  danger: styles.danger,
};

/**
 * Square, text-free button for modal closes and toolbar actions. The icon is a
 * child and paints itself with `currentColor`, so any glyph (or even a
 * non-glyph node) works; `label` is the only required prop beyond `children`.
 */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { className, label, size = 'md', tone = 'default', type = 'button', ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      {...props}
      type={type}
      aria-label={label}
      className={joinClassNames(
        styles.button,
        sizeClassNames[size],
        toneClassNames[tone],
        className,
      )}
    />
  );
});
