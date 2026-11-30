// A lightweight modal wrapper around BrandReferencePicker.
//
// Unlike NewBrandModal (which owns its own URL field + extraction kickoff),
// this modal is a pure picker: it surfaces the full searchable brand gallery
// (hundreds of references) and calls `onPick` with the chosen brand, then
// closes. Hosts decide what picking means — e.g. the Design System create flow
// drops the brand's domain into its source-URL list rather than extracting
// immediately.

import { useCallback, useRef } from 'react';
import { Dialog, IconButton } from '@open-design/components';
import type { BrandReference } from '../runtime/brand-references';
import { BrandReferencePicker } from './BrandReferencePicker';
import { Icon } from './Icon';
import styles from './BrandPickerModal.module.css';

interface Props {
  open: boolean;
  onClose: () => void;
  /** Fired with the chosen brand; the modal closes itself afterwards. */
  onPick: (brand: BrandReference) => void;
  title?: string;
  subtitle?: string;
  /** Forwarded to the picker's hover affordance + quick-pick row so the label
   *  matches what picking does here (e.g. "Add" when the host only adds the
   *  brand's site as a style reference rather than extracting immediately). */
  actionLabel?: string;
  quickPicksLabel?: string;
}

export function BrandPickerModal({
  open,
  onClose,
  onPick,
  title,
  subtitle,
  actionLabel,
  quickPicksLabel,
}: Props) {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const handlePick = useCallback(
    (brand: BrandReference) => {
      onPick(brand);
      onClose();
    },
    [onPick, onClose],
  );

  if (!open) return null;

  return (
    <Dialog
      ariaLabel={title ?? 'Start from a brand'}
      className={styles.modal}
      closeOnEscape
      data-testid="brand-picker-modal"
      inertBackground
      layout="sectioned"
      onClose={onClose}
    >
      <header className={styles.head}>
        <div className={styles.headText}>
          {title ? <h2 className={styles.title}>{title}</h2> : null}
          {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
        </div>
        <IconButton
          label="Close"
          onClick={onClose}
          data-testid="brand-picker-modal-close"
        >
          <Icon name="close" size={16} />
        </IconButton>
      </header>
      <div className={styles.pickerWrap} ref={scrollRef}>
        <BrandReferencePicker
          variant="compact"
          onPick={handlePick}
          actionLabel={actionLabel}
          quickPicksLabel={quickPicksLabel}
          scrollRootRef={scrollRef}
        />
      </div>
    </Dialog>
  );
}
