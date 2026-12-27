import type { CSSProperties, RefObject } from 'react';
import type { PokemonFilters } from '../../services/pokeApi.types';
import { formatName } from '../../utils/formatPokemon';
import styles from './CatalogFilters.module.scss';
import { NameSearch } from './NameSearch';
import { cardThemes } from './theme/typeThemes';

const TYPE_THEMES = cardThemes.filter(({ id }) => id !== 'neutral');
const GENERATIONS = [1, 2, 3, 4, 5, 6, 7, 8, 9];

const gemColor = (color: string | undefined) =>
  ({ '--gem-color': color }) as CSSProperties;

interface CatalogFiltersProps {
  filters: PokemonFilters;
  searchRef: RefObject<HTMLInputElement | null>;
  /** Typing: the catalog follows after a pause. */
  onChange: (filters: PokemonFilters) => void;
  /** A finished choice: the catalog follows at once. */
  onApply: (filters: PokemonFilters) => void;
  onReset: () => void;
}

export const CatalogFilters = ({
  filters,
  searchRef,
  onChange,
  onApply,
  onReset,
}: CatalogFiltersProps) => {
  const { name, type, generation } = filters;
  const hasFilters = name !== '' || type !== null || generation !== null;
  const selectedTheme = TYPE_THEMES.find(({ id }) => id === type);

  return (
    <form
      className={styles.filters}
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        onApply(filters);
      }}
    >
      <NameSearch
        filters={filters}
        inputRef={searchRef}
        onType={(text) => onChange({ ...filters, name: text })}
        onPick={(pickedName) => onApply({ ...filters, name: pickedName })}
      />
      <span className={styles.separator} aria-hidden="true" />
      <div
        className={`${styles.plate} ${styles.type}`}
        style={gemColor(selectedTheme?.aura)}
      >
        <span className={styles.gem} aria-hidden="true" />
        <select
          className={styles.control}
          aria-label="Type"
          value={type ?? ''}
          onChange={(event) => onApply({ ...filters, type: event.target.value || null })}
        >
          <option value="">All types</option>
          {TYPE_THEMES.map(({ id, aura }) => (
            <option key={id} value={id} style={gemColor(aura)}>
              {formatName(id)}
            </option>
          ))}
        </select>
        <span className={styles.arrow} aria-hidden="true" />
      </div>
      <span className={styles.separator} aria-hidden="true" />
      <div className={`${styles.plate} ${styles.generation}`}>
        <select
          className={styles.control}
          aria-label="Generation"
          value={generation ?? ''}
          onChange={(event) =>
            onApply({ ...filters, generation: Number(event.target.value) || null })
          }
        >
          <option value="">All generations</option>
          {GENERATIONS.map((number) => (
            <option key={number} value={number}>
              Generation {number}
            </option>
          ))}
        </select>
        <span className={styles.arrow} aria-hidden="true" />
      </div>
      <button
        type="button"
        className={styles.reset}
        disabled={!hasFilters}
        onClick={onReset}
      >
        Reset
      </button>
    </form>
  );
};
