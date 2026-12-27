import { useState } from 'react';
import { Pokeball } from '../../../components/Pokeball';
import styles from './PokemonImage.module.scss';

interface PokemonImageProps {
  src: string | null;
  alt: string;
  /** Takes the whole parent instead of the place of the figure on a card. */
  fill?: boolean;
}

export const PokemonImage = ({ src, alt, fill }: PokemonImageProps) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);

  if (!src || hasFailed) {
    return (
      <svg
        className={styles.image}
        data-fill={fill}
        viewBox="0 0 100 100"
        role="img"
        aria-label={`${alt}: image unavailable`}
      >
        <g className={styles.placeholder}>
          <path d="M50 14 76 50 50 86 24 50Z" />
          <path d="M50 14V86M24 50H76M50 32 63 50 50 68 37 50Z" />
        </g>
      </svg>
    );
  }

  return (
    <>
      {!isLoaded && <Pokeball className={fill ? styles.fillLoader : styles.loader} />}
      <img
        className={styles.image}
        data-fill={fill}
        data-loading={!isLoaded || undefined}
        src={src}
        alt={alt}
        width={512}
        height={512}
        loading="lazy"
        decoding="async"
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasFailed(true)}
      />
    </>
  );
};
