import { CARD_VIEW_BOX } from '../theme/cardGeometry';
import styles from './CardBackground.module.scss';

export const CardBackground = ({ themeId }: { themeId: string }) => (
  <div className={styles.background} aria-hidden="true">
    <svg className={styles.artwork} viewBox={CARD_VIEW_BOX}>
      <g className={styles.rings}>
        <circle cx="512" cy="693" r="370" />
        <circle cx="512" cy="693" r="399" strokeWidth="2.5" />
        <circle cx="512" cy="693" r="414" strokeDasharray="1.5 5" />
      </g>
      <use href={`#scene-${themeId}`} x="13" y="8" width="998" height="1497" />
    </svg>
  </div>
);
