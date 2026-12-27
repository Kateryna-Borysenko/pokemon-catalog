import type { CSSProperties } from 'react';
import { ErrorMessage } from '../../../components/ErrorMessage';
import { Loader } from '../../../components/Loader';
import {
  useGetEvolutionQuery,
  useGetSpeciesDetailsQuery,
} from '../../../services/pokeApi';
import type { EvolutionStage, Pokemon } from '../../../services/pokeApi.types';
import { formatName } from '../../../utils/formatPokemon';
import { PokemonImage } from '../PokemonCard/PokemonImage';
import { getCardTheme } from '../theme/typeThemes';
import styles from './Evolution.module.scss';
import { getModalVariables } from './modalVariables';
import { Section } from './Sections';

const FAN_COLUMNS = 4;

const getTheme = (pokemon: Pokemon) => getCardTheme(pokemon.types[0]);

/** Many short branches, as those of Eevee, stand in rows under the first Pokémon. */
const isFan = ({ evolvesTo }: EvolutionStage) =>
  evolvesTo.length > 2 && evolvesTo.every((next) => next.evolvesTo.length === 0);

/** Centre of a column in percent of the width. */
const getCentre = (index: number, count: number) => ((index + 0.5) / count) * 100;

interface Line {
  pokemon: Pokemon;
  d: string;
}

/** The lines have the colour of the Pokémon they lead to. */
const Lines = ({ lines, className }: { lines: Line[]; className: string }) => (
  <svg
    className={className}
    viewBox="0 0 100 100"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    {lines.map(({ pokemon, d }) => (
      <g key={pokemon.id} fill="none">
        <path className={styles.glow} d={d} stroke={getTheme(pokemon).aura} />
        <path className={styles.line} d={d} stroke={getTheme(pokemon).line} />
      </g>
    ))}
  </svg>
);

interface StageProps {
  stage: EvolutionStage;
  depth: number;
  currentId: number;
  onSelect: (id: number) => void;
}

const Step = ({
  pokemon,
  depth,
  currentId,
  onSelect,
}: Omit<StageProps, 'stage'> & { pokemon: Pokemon }) => {
  const name = formatName(pokemon.name);
  const longestWord = Math.max(...name.split(' ').map((word) => word.length));

  return (
    <button
      type="button"
      className={styles.step}
      style={
        {
          ...getModalVariables(getTheme(pokemon)),
          '--word-length': longestWord,
          '--depth': depth,
        } as CSSProperties
      }
      aria-current={pokemon.id === currentId || undefined}
      onClick={() => onSelect(pokemon.id)}
    >
      <span className={styles.portrait}>
        <span className={styles.figure}>
          <PokemonImage src={pokemon.imageUrl} alt="" fill />
        </span>
        <svg className={styles.crystal} viewBox="0 0 100 34" aria-hidden="true">
          <path d="M50 34 22 25 4 10 50 18Z" fill="var(--gem-dark)" />
          <path d="M50 34 78 25 96 10 50 18Z" fill="var(--gem-mid)" />
          <path d="M4 10 26 2H74L96 10 50 18Z" fill="var(--gem-light)" />
        </svg>
      </span>
      <span className={styles.name}>{name}</span>
    </button>
  );
};

const Stage = ({ stage, depth, currentId, onSelect }: StageProps) => {
  const { pokemon, evolvesTo } = stage;
  const next = evolvesTo.map((branch) => branch.pokemon);
  const fan = isFan(stage);
  const columns = Math.min(next.length, FAN_COLUMNS);
  // Lines to the second row go down between the columns of the first one.
  const secondRow = next.slice(FAN_COLUMNS).map((target, index) => {
    const isLeft = index < FAN_COLUMNS / 2;
    return {
      pokemon: target,
      centre: getCentre(index, FAN_COLUMNS),
      // Two lines share the middle gap: they stand next to each other.
      gap: ((index + (isLeft ? 1 : 0)) / FAN_COLUMNS) * 100 + (isLeft ? -0.7 : 0.7),
    };
  });

  const firstLines = fan
    ? [
        ...next.slice(0, FAN_COLUMNS).map((target, index) => {
          const end = getCentre(index, columns);
          return { pokemon: target, d: `M50 0C50 60 ${end} 40 ${end} 100` };
        }),
        ...secondRow.map(({ pokemon: target, gap }) => ({
          pokemon: target,
          d: `M50 0C50 60 ${gap} 40 ${gap} 100`,
        })),
      ]
    : next.map((target, index) => {
        const end = getCentre(index, next.length);
        return { pokemon: target, d: `M0 50C60 50 40 ${end} 100 ${end}` };
      });

  return (
    <li className={styles.stage} data-fan={fan || undefined}>
      <Step pokemon={pokemon} depth={depth} currentId={currentId} onSelect={onSelect} />
      {next.length > 0 && (
        <>
          <Lines className={styles.connector} lines={firstLines} />
          <div className={styles.next}>
            {fan && secondRow.length > 0 && (
              <>
                <Lines
                  className={styles.passage}
                  lines={secondRow.map(({ pokemon: target, gap }) => ({
                    pokemon: target,
                    d: `M${gap} 0V100`,
                  }))}
                />
                <Lines
                  className={styles.rowConnector}
                  lines={secondRow.map(({ pokemon: target, gap, centre }) => ({
                    pokemon: target,
                    d: `M${gap} 0C${gap} 60 ${centre} 40 ${centre} 100`,
                  }))}
                />
              </>
            )}
            <ul
              className={styles.branches}
              style={{ '--columns': columns } as CSSProperties}
              role="list"
              aria-label={`${formatName(pokemon.name)} evolves into`}
            >
              {evolvesTo.map((branch) => (
                <Stage
                  key={branch.pokemon.id}
                  stage={branch}
                  depth={depth + 1}
                  currentId={currentId}
                  onSelect={onSelect}
                />
              ))}
            </ul>
          </div>
        </>
      )}
    </li>
  );
};

interface EvolutionProps {
  pokemon: Pokemon;
  onSelect: (id: number) => void;
}

const NoEvolution = () => <p className={styles.note}>This Pokémon does not evolve.</p>;

const EvolutionPath = ({
  chainId,
  pokemon,
  onSelect,
}: EvolutionProps & { chainId: number }) => {
  const {
    currentData: root,
    isError,
    isFetching,
    refetch,
  } = useGetEvolutionQuery(chainId);

  if (root) {
    if (root.evolvesTo.length === 0) return <NoEvolution />;
    return (
      <ul className={styles.evolution} role="list">
        <Stage
          key={root.pokemon.id}
          stage={root}
          depth={0}
          currentId={pokemon.id}
          onSelect={onSelect}
        />
      </ul>
    );
  }
  return isError && !isFetching ? (
    <ErrorMessage message="We couldn't load the evolution." onRetry={refetch} />
  ) : (
    <Loader label="Loading evolution…" />
  );
};

export const Evolution = ({ pokemon, onSelect }: EvolutionProps) => {
  const {
    currentData: species,
    isError,
    isFetching,
    refetch,
  } = useGetSpeciesDetailsQuery(pokemon.id);
  const chainId = species?.evolutionChainId;

  return (
    <Section title="Evolution">
      {species ? (
        chainId ? (
          <EvolutionPath chainId={chainId} pokemon={pokemon} onSelect={onSelect} />
        ) : (
          <NoEvolution />
        )
      ) : isError && !isFetching ? (
        <ErrorMessage message="We couldn't load the evolution." onRetry={refetch} />
      ) : (
        <Loader label="Loading evolution…" />
      )}
    </Section>
  );
};
