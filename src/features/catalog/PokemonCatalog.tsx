import { useMemo, useRef, useState } from 'react';
import { ErrorMessage } from '../../components/ErrorMessage';
import { Loader } from '../../components/Loader';
import { NoResults } from '../../components/NoResults';
import { useGetPokemonPageInfiniteQuery } from '../../services/pokeApi';
import type { PokemonFilters } from '../../services/pokeApi.types';
import { useDebouncedValue } from '../../utils/useDebouncedValue';
import { CatalogEnd } from './CatalogEnd';
import { CatalogFilters } from './CatalogFilters';
import { InfiniteScrollTrigger } from './InfiniteScrollTrigger';
import styles from './PokemonCatalog.module.scss';
import { PokemonCard } from './PokemonCard/PokemonCard';
import { CardSvgDefs } from './theme/CardSvgDefs';

const NO_FILTERS: PokemonFilters = { name: '', type: null, generation: null };

const TYPING_PAUSE_MS = 300;

interface PokemonResultsProps {
  filters: PokemonFilters;
  onReset: () => void;
}

const PokemonResults = ({ filters, onReset }: PokemonResultsProps) => {
  // `currentData` is empty while new filters load, so old cards never pass for new results.
  const {
    currentData: data,
    isError,
    isFetching,
    hasNextPage,
    fetchNextPage,
    refetch,
  } = useGetPokemonPageInfiniteQuery({ ...filters, name: filters.name.trim() });

  const pokemons = useMemo(() => {
    const items = data?.pages.flatMap((page) => page.items) ?? [];
    return [...new Map(items.map((pokemon) => [pokemon.id, pokemon])).values()];
  }, [data]);

  if (!data) {
    return (
      <div className={styles.placeholder}>
        {isError && !isFetching ? (
          <ErrorMessage message="We couldn't load the Pokémon." onRetry={refetch} />
        ) : (
          <Loader label="Loading Pokémon…" />
        )}
      </div>
    );
  }

  const hasListFilter = filters.type !== null || filters.generation !== null;
  const isFiltered = hasListFilter || filters.name.trim() !== '';

  if (pokemons.length === 0) {
    return (
      <div className={styles.placeholder}>
        <NoResults
          hint={
            hasListFilter
              ? 'Try another name, type or generation.'
              : 'Check the spelling. Names are in English.'
          }
          onReset={onReset}
        />
      </div>
    );
  }

  return (
    <>
      <CardSvgDefs />
      <ul className={styles.grid} role="list">
        {pokemons.map((pokemon) => (
          <li key={pokemon.id} className={styles.item}>
            <PokemonCard pokemon={pokemon} />
          </li>
        ))}
      </ul>
      <div className={styles.status}>
        {isFetching && <Loader label="Loading more Pokémon…" />}
        {!isFetching && isError && (
          <ErrorMessage
            message="We couldn't load more Pokémon."
            onRetry={fetchNextPage}
          />
        )}
        {!isFetching && !isError && hasNextPage && (
          <InfiniteScrollTrigger onReach={fetchNextPage} />
        )}
        {!hasNextPage && <CatalogEnd foundCount={isFiltered ? pokemons.length : null} />}
      </div>
    </>
  );
};

export const PokemonCatalog = () => {
  const [filters, setFilters] = useState(NO_FILTERS);
  const [appliedFilters, applyFilters] = useDebouncedValue(filters, TYPING_PAUSE_MS);
  const searchRef = useRef<HTMLInputElement>(null);

  const applyNow = (next: PokemonFilters) => {
    setFilters(next);
    applyFilters(next);
  };

  const resetFilters = () => {
    applyNow(NO_FILTERS);
    // The pressed button becomes disabled or disappears, so focus needs a new place.
    searchRef.current?.focus();
  };

  return (
    <>
      <CatalogFilters
        filters={filters}
        searchRef={searchRef}
        onChange={setFilters}
        onApply={applyNow}
        onReset={resetFilters}
      />
      <PokemonResults filters={appliedFilters} onReset={resetFilters} />
    </>
  );
};
