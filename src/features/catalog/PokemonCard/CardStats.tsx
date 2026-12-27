import styles from './CardStats.module.scss';

interface CardStatsProps {
  heightM: number;
  weightKg: number;
}

export const CardStats = ({ heightM, weightKg }: CardStatsProps) => (
  <dl className={styles.stats}>
    <div className={styles.stat}>
      <dt>Height</dt>
      <dd>{heightM} m</dd>
    </div>
    <div className={styles.stat}>
      <dt>Weight</dt>
      <dd>{weightKg} kg</dd>
    </div>
  </dl>
);
