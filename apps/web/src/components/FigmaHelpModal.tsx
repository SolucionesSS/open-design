import { Dialog, IconButton } from '@open-design/components';
import { useT } from '../i18n';
import { Icon } from './Icon';
import styles from './FigmaHelpModal.module.css';

export function FigmaHelpModal({ onClose }: { onClose: () => void }) {
  const t = useT();

  return (
    <Dialog
      ariaLabelledBy="figma-help-title"
      backdropClassName={styles.backdrop}
      className={styles.modal}
      closeOnEscape
      inertBackground
      layout="sectioned"
      onClose={onClose}
    >
      <header className={styles.head}>
        <h2 id="figma-help-title" className={styles.title}>
          {t('chat.figmaHelp.title')}
        </h2>
        <IconButton label={t('common.close')} onClick={onClose}>
          <Icon name="close" size={16} />
        </IconButton>
      </header>
      <div className={styles.body}>
        <p>{t('chat.figmaHelp.intro')}</p>
        <ol className={styles.steps}>
          <li>{t('chat.figmaHelp.step1')}</li>
          <li>{t('chat.figmaHelp.step2')}</li>
          <li>{t('chat.figmaHelp.step3')}</li>
        </ol>
        <p className={styles.note}>{t('chat.figmaHelp.note')}</p>
      </div>
    </Dialog>
  );
}
