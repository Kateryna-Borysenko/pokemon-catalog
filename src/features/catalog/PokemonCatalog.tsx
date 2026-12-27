import { useMemo } from 'react';
import { ErrorMessage } from '../../components/ErrorMessage';
import { Loader } from '../../components/Loader';
import { useGetPokemonPageInfiniteQuery } from '../../services/pokeApi';
import { InfiniteScrollTrigger } from './InfiniteScrollTrigger';
import styles from './PokemonCatalog.module.scss';
import { PokemonCard } from './PokemonCard/PokemonCard';
import { CardSvgDefs } from './theme/CardSvgDefs';

export const PokemonCatalog = () => {
  const { data, isError, isFetching, hasNextPage, fetchNextPage, refetch } =
    useGetPokemonPageInfiniteQuery();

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
        {!hasNextPage && <p>You've reached the end of the catalog</p>}
      </div>
    </>
  );
};
