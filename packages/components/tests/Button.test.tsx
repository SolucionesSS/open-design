// @vitest-environment jsdom

import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { Button } from '../src/button';
import styles from '../src/button.module.css';

afterEach(() => {
  cleanup();
});

const VARIANTS = ['default', 'primary', 'primary-ghost', 'ghost', 'subtle', 'secondary'] as const;
const SIZES = ['default', 'icon', 'sm'] as const;

const VARIANT_MODULE_CLASS: Record<(typeof VARIANTS)[number], string | undefined> = {
  default: undefined,
  primary: styles.primary,
  'primary-ghost': styles.primaryGhost,
  ghost: styles.ghost,
  subtle: styles.subtle,
  secondary: styles.secondary,
};

const SIZE_MODULE_CLASS: Record<(typeof SIZES)[number], string | undefined> = {
  default: undefined,
  icon: styles.icon,
  sm: styles.sm,
};

/**
 * Bare primitive class names that pre-`Button` markup still writes into JSX
 * (`className="primary"`, `className="icon-btn"`). `Button` used to append them
 * as compatibility, which made every variant answer to two stylesheets. The
 * module is the only source now, so no variant/size may emit one of these.
 */
const LEGACY_GLOBAL_CLASSES = ['primary', 'primary-ghost', 'ghost', 'subtle', 'icon-btn'] as const;

describe('Button', () => {
  it('renders a type=button by default so it never submits an enclosing form', () => {
    render(<Button>Save</Button>);
    expect(screen.getByRole('button', { name: 'Save' }).getAttribute('type')).toBe('button');
  });

  it('emits only CSS-module classes — the legacy global surface is never appended', () => {
    for (const variant of VARIANTS) {
      for (const size of SIZES) {
        const { container, unmount } = render(
          <Button variant={variant} size={size}>
            {variant}/{size}
          </Button>,
        );
        const button = container.querySelector('button');
        expect(button).not.toBeNull();

        const expected = [
          styles.button,
          VARIANT_MODULE_CLASS[variant],
          SIZE_MODULE_CLASS[size],
        ].filter((name): name is string => Boolean(name));

        // Exactly the module classes — one stylesheet owns this button.
        expect([...button!.classList].sort()).toEqual([...expected].sort());

        for (const legacy of LEGACY_GLOBAL_CLASSES) {
          expect(
            button!.classList.contains(legacy),
            `${variant}/${size} leaked the legacy global class .${legacy}`,
          ).toBe(false);
        }

        unmount();
      }
    }
  });

  it('keeps the caller className and disabled state', () => {
    render(
      <Button className="extra" disabled>
        Send
      </Button>,
    );
    const button = screen.getByRole('button', { name: 'Send' }) as HTMLButtonElement;
    expect(button.classList.contains('extra')).toBe(true);
    expect(button.disabled).toBe(true);
  });
});
