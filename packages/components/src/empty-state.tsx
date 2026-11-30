import type { HTMLAttributes, ReactNode } from 'react';

import { joinClassNames } from './class-names';
import styles from './empty-state.module.css';

export type EmptyStateVariant = 'dashed' | 'card';

export interface EmptyStateProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** `dashed` is the quiet placeholder; `card` is the filled, inline variant. */
  variant?: EmptyStateVariant;
  title?: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
}

export function EmptyState({
  variant = 'dashed',
  title,
  description,
  action,
  children,
  className,
  ...props
}: EmptyStateProps) {
  return (
    <div
      className={joinClassNames(styles.emptyState, variant === 'card' && styles.card, className)}
      {...props}
    >
      {title ? <p className={styles.title}>{title}</p> : null}
      {description ? <p className={styles.description}>{description}</p> : null}
      {children}
      {action ? <div className={styles.action}>{action}</div> : null}
    </div>
  );
}
