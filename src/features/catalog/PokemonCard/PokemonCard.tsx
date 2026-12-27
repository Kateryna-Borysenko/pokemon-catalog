import type { CSSProperties } from 'react';
import type { Pokemon } from '../../../services/pokeApi.types';
import { formatName, formatNumber } from '../../../utils/formatPokemon';
import { getCardTheme } from '../theme/typeThemes';
import { CardBackground } from './CardBackground';
import { CardFrame } from './CardFrame';
import { CardStats } from './CardStats';
import styles from './PokemonCard.module.scss';
import { PokemonImage } from './PokemonImage';
import { TypePlate } from './TypePlate';

export const PokemonCard = ({ pokemon }: { pokemon: Pokemon }) => {
  const theme = getCardTheme(pokemon.types[0]);
  const name = formatName(pokemon.name);
  const cssVariables = {
    '--card-glow': theme.background.glow,
    '--card-mid': theme.background.mid,
    '--card-edge': theme.background.edge,
    '--card-line': theme.line,
    '--card-text-light': theme.text.light,
    '--card-text-dark': theme.text.dark,
    '--card-aura': theme.aura,
    '--name-length': name.length,
  } as CSSProperties;

  return (
    <article className={styles.card} style={cssVariables}>
      <div className={styles.body}>
        <CardBackground themeId={theme.id} />
        <CardFrame themeId={theme.id} />
        <div className={styles.figure}>
          <PokemonImage src={pokemon.imageUrl} alt={name} />
        </div>
        <div className={styles.content}>
          <p className={styles.number}>{formatNumber(pokemon.id)}</p>
          <h2 className={styles.name}>{name}</h2>
          <TypePlate types={pokemon.types} />
          <CardStats heightM={pokemon.heightM} weightKg={pokemon.weightKg} />
        </div>
      </div>
    </article>
  );
};
