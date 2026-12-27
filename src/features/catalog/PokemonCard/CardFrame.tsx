import { CARD_VIEW_BOX } from '../theme/cardGeometry';
import styles from './CardFrame.module.scss';

export const CardFrame = ({ themeId }: { themeId: string }) => (
  <svg className={styles.frame} viewBox={CARD_VIEW_BOX} aria-hidden="true">
    <use href={`#frame-${themeId}`} x="13" y="8" width="998" height="1497" />
  </svg>
);
