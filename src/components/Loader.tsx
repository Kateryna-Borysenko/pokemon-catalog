import styles from './Loader.module.scss';
import { Pokeball } from './Pokeball';

export const Loader = ({ label }: { label: string }) => (
  <div className={styles.loader} role="status">
    <Pokeball className={styles.ball} />
    <span>{label}</span>
  </div>
);
