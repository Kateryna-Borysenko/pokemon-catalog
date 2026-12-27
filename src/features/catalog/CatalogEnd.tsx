import { Cubone } from '../../components/Cubone';
import styles from './CatalogEnd.module.scss';

const getMessage = (foundCount: number | null) => {
  if (foundCount === null) return "That's all! You've met every Pokémon";
  if (foundCount === 1) return "Just one! You've found a rare one";
  if (foundCount <= 5) return `Nice! A small team of ${foundCount} Pokémon`;
  if (foundCount <= 20) return `Great catch! ${foundCount} Pokémon found`;
  return `Wow! A whole crowd: ${foundCount} Pokémon`;
};

interface CatalogEndProps {
  /** Number of search results; null for the whole catalog. */
  foundCount: number | null;
}

export const CatalogEnd = ({ foundCount }: CatalogEndProps) => (
  <div className={styles.end}>
    <Cubone />
    <p>{getMessage(foundCount)}</p>
  </div>
);
