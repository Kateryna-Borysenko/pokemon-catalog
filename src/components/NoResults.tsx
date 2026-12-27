import { Cubone } from './Cubone';
import styles from './NoResults.module.scss';

interface NoResultsProps {
  hint: string;
  onReset: () => void;
}

export const NoResults = ({ hint, onReset }: NoResultsProps) => (
  <div className={styles.message} role="status">
    <Cubone />
    <p className={styles.title}>No Pokémon found</p>
    <p>Cubone looked everywhere, even under the bone.</p>
    <p>{hint}</p>
    <button type="button" className={styles.button} onClick={onReset}>
      Reset filters
    </button>
  </div>
);
