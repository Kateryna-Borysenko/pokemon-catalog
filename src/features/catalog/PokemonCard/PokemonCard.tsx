import { memo, type CSSProperties } from 'react';
import type { Pokemon } from '../../../services/pokeApi.types';
import { formatName, formatNumber } from '../../../utils/formatPokemon';
import { getCardTheme, getCardVariables } from '../theme/typeThemes';
import { CardBackground } from './CardBackground';
import { CardFrame } from './CardFrame';
import { CardStats } from './CardStats';
import styles from './PokemonCard.module.scss';
import { PokemonImage } from './PokemonImage';
import { TypePlate } from './TypePlate';

interface PokemonCardProps {
  pokemon: Pokemon;
  /** Without it the card is a picture that cannot be pressed. */
  onOpen?: (id: number, byKeyboard: boolean) => void;
}

export const PokemonCard = memo(({ pokemon, onOpen }: PokemonCardProps) => {
  const theme = getCardTheme(pokemon.types[0]);
  const name = formatName(pokemon.name);
  const cssVariables = {
    ...getCardVariables(theme),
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
      {onOpen && (
        <button
          type="button"
          className={styles.open}
          aria-label={`${name}, view details`}
          aria-haspopup="dialog"
          onClick={(event) => {
            // Safari does not focus a pressed button, and the window returns focus here.
            event.currentTarget.focus({ preventScroll: true });
            // A click made by Enter or Space has no click count.
            onOpen(pokemon.id, event.detail === 0);
          }}
        />
      )}
    </article>
  );
});
PokemonCard.displayName = 'PokemonCard';
