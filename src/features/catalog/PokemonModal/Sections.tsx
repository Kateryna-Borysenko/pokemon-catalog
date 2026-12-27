import type { ReactNode } from 'react';
import { ErrorMessage } from '../../../components/ErrorMessage';
import { Loader } from '../../../components/Loader';
import { useGetSpeciesDetailsQuery } from '../../../services/pokeApi';
import type { Pokemon } from '../../../services/pokeApi.types';
import { formatName } from '../../../utils/formatPokemon';
import styles from './Sections.module.scss';

/** The highest base stat a Pokémon can have; one scale makes the bars comparable. */
const MAX_STAT = 255;

const STAT_LABELS: Record<string, string> = {
  hp: 'HP',
  'special-attack': 'Special Attack',
  'special-defense': 'Special Defense',
};

export const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className={styles.section}>
    <h3 className={styles.title}>{title}</h3>
    {children}
  </section>
);

export const Description = ({ pokemon }: { pokemon: Pokemon }) => {
  const {
    currentData: species,
    isError,
    isFetching,
    refetch,
  } = useGetSpeciesDetailsQuery(pokemon.id);

  if (species) {
    return (
      <p className={styles.description}>
        {species.description ?? 'No description available.'}
      </p>
    );
  }
  return isError && !isFetching ? (
    <ErrorMessage message="We couldn't load the description." onRetry={refetch} />
  ) : (
    <Loader label="Loading details…" />
  );
};

/** Height and weight are on the card itself. */
export const Facts = ({ pokemon }: { pokemon: Pokemon }) => {
  const { currentData: species, isFetching } = useGetSpeciesDetailsQuery(pokemon.id);

  // After an error the message in the description covers these two facts.
  if (!species && !isFetching) return null;

  const fallback = species ? 'Unknown' : '…';
  const facts = [
    ['Generation', species?.generation ?? fallback],
    ['Species', species?.genus ?? fallback],
  ];

  return (
    <dl className={styles.facts}>
      {facts.map(([label, value]) => (
        <div key={label} className={styles.fact}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
};

export const Abilities = ({ pokemon }: { pokemon: Pokemon }) => (
  <Section title="Abilities">
    {pokemon.abilities.length > 0 ? (
      <ul className={styles.abilities} role="list">
        {pokemon.abilities.map(({ name, isHidden }) => (
          <li key={`${name}-${isHidden}`} className={styles.ability}>
            {formatName(name)}
            {isHidden && <span className={styles.hidden}>Hidden</span>}
          </li>
        ))}
      </ul>
    ) : (
      <p className={styles.note}>No abilities available.</p>
    )}
  </Section>
);

export const Stats = ({ pokemon }: { pokemon: Pokemon }) => (
  <Section title="Base stats">
    {pokemon.stats.length > 0 ? (
      <dl className={styles.stats}>
        {pokemon.stats.map(({ name, value }) => (
          <div key={name} className={styles.stat}>
            <dt>{STAT_LABELS[name] ?? formatName(name)}</dt>
            <dd>
              <span className={styles.value}>{value}</span>
              <span className={styles.bar} aria-hidden="true">
                <span style={{ width: `${Math.min(value / MAX_STAT, 1) * 100}%` }} />
              </span>
            </dd>
          </div>
        ))}
      </dl>
    ) : (
      <p className={styles.note}>No base stats available.</p>
    )}
  </Section>
);
