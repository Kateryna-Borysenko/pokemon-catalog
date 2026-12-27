import type { RefObject } from 'react';
import type { Pokemon } from '../../../services/pokeApi.types';
import { formatName } from '../../../utils/formatPokemon';
import { PokemonCard } from '../PokemonCard/PokemonCard';
import styles from './AlbumLayout.module.scss';
import { Evolution } from './Evolution';
import { Abilities, Description, Facts, Stats } from './Sections';

interface AlbumLayoutProps {
  pokemon: Pokemon;
  scrollerRef: RefObject<HTMLDivElement | null>;
  onSelect: (id: number) => void;
}

/** A spread of a collector's album: the card on the left page, the data on the right. */
export const AlbumLayout = ({ pokemon, scrollerRef, onSelect }: AlbumLayoutProps) => (
  <div className={styles.album}>
    <div
      ref={scrollerRef}
      className={styles.spread}
      tabIndex={0}
      role="group"
      aria-label={`${formatName(pokemon.name)} details`}
    >
      <div className={styles.cardPage}>
        <div className={styles.cardColumn}>
          <PokemonCard key={pokemon.id} pokemon={pokemon} />
          <div className={styles.facts}>
            <Facts pokemon={pokemon} />
          </div>
        </div>
      </div>
      <div className={styles.dataPage}>
        <Description pokemon={pokemon} />
        <Abilities pokemon={pokemon} />
        <Stats pokemon={pokemon} />
        <Evolution pokemon={pokemon} onSelect={onSelect} />
      </div>
    </div>
  </div>
);
