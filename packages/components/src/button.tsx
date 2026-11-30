import { forwardRef } from 'react';
import type { ButtonHTMLAttributes } from 'react';

import { joinClassNames } from './class-names';
import styles from './button.module.css';

export type ButtonVariant = 'default' | 'primary' | 'primary-ghost' | 'ghost' | 'subtle' | 'secondary';
export type ButtonSize = 'default' | 'icon' | 'sm';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

/*
 * Variant/size chrome lives in `button.module.css` ONLY. The old second class
 * (`primary` / `ghost` / `icon-btn`, …) was compatibility scaffolding for
 * pre-`Button` markup, and made every variant answer to two stylesheets: the
 * global legacy block in `packages/components/src/styles.css` and this module.
 * Raw markup that still writes those classes keeps working off that global
 * block; `Button` itself never emits them again.
 */
const variantClassNames: Record<ButtonVariant, string | undefined> = {
  default: undefined,
  primary: styles.primary,
  'primary-ghost': styles.primaryGhost,
  ghost: styles.ghost,
  subtle: styles.subtle,
  // chat 设计稿的 .btn.mod-secondary:白底细描边,hover 只加深描边与字色。
  secondary: styles.secondary,
};

const sizeClassNames: Record<ButtonSize, string | undefined> = {
  default: undefined,
  icon: styles.icon,
  // chat 设计稿的 .btn.mod-sm:26px 高、12px/600、胶囊角。设计稿里 chat 面板
  // 全部 28 个按钮都是这一档,没有一个用默认尺寸。
  sm: styles.sm,
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, type = 'button', variant = 'default', size = 'default', ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={joinClassNames(
        styles.button,
        variantClassNames[variant],
        sizeClassNames[size],
        className,
      )}
      {...props}
    />
  );
});
