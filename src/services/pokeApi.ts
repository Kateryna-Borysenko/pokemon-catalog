import {
  createApi,
  fetchBaseQuery,
  type FetchBaseQueryError,
} from '@reduxjs/toolkit/query/react';
import { cleanText, matchesName } from '../utils/formatPokemon';
import { mapWithConcurrency } from '../utils/mapWithConcurrency';
import type {
  ChainLinkResponse,
  EvolutionChainResponse,
  EvolutionLink,
  EvolutionStage,
  GenerationResponse,
  Pokemon,
  PokemonDetailsResponse,
  PokemonFilters,
  PokemonPage,
  PokemonSpecies,
  SpeciesDetails,
  SpeciesDetailsResponse,
  SpeciesListResponse,
  TypeResponse,
} from './pokeApi.types';

const PAGE_SIZE = 20;
const MAX_PARALLEL_DETAILS = 6;
const REQUEST_TIMEOUT_MS = 15_000;
/** Pokémon data does not change during a session, so every answer is requested once. */
const KEEP_FOR_SESSION = { keepUnusedDataFor: Infinity };

const getIdFromUrl = (url: string) => Number(url.split('/').filter(Boolean).at(-1));

const toPokemon = (details: PokemonDetailsResponse): Pokemon => ({
  id: details.id,
  name: details.species.name,
  types: [...details.types].sort((a, b) => a.slot - b.slot).map(({ type }) => type.name),
  // The API returns decimetres and hectograms.
  heightM: details.height / 10,
  weightKg: details.weight / 10,
  imageUrl: details.sprites.other?.home?.front_default ?? null,
  abilities: [...details.abilities]
    .sort((a, b) => a.slot - b.slot)
    .flatMap(({ ability, is_hidden }) =>
      ability ? [{ name: ability.name, isHidden: is_hidden }] : [],
    ),
  stats: details.stats.map(({ stat, base_stat }) => ({
    name: stat.name,
    value: base_stat,
  })),
});

const toSpeciesDetails = (response: SpeciesDetailsResponse): SpeciesDetails => {
  // The list goes from the oldest game to the newest one.
  const text = response.flavor_text_entries.findLast(
    ({ language }) => language.name === 'en',
  )?.flavor_text;
  const genus = response.genera.find(({ language }) => language.name === 'en')?.genus;

  return {
    description: cleanText(text ?? '') || null,
    genus: genus || null,
    generation: response.generation && getIdFromUrl(response.generation.url),
    evolutionChainId:
      response.evolution_chain && getIdFromUrl(response.evolution_chain.url),
  };
};

const toEvolutionLink = ({ species, evolves_to }: ChainLinkResponse): EvolutionLink => ({
  id: getIdFromUrl(species.url),
  evolvesTo: evolves_to.map(toEvolutionLink),
});

const getChainIds = ({ id, evolvesTo }: EvolutionLink): number[] => [
  id,
  ...evolvesTo.flatMap(getChainIds),
];

const isRequestError = (error: unknown): error is FetchBaseQueryError =>
  typeof error === 'object' && error !== null && 'status' in error;

const baseApi = createApi({
  reducerPath: 'pokeApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://pokeapi.co/api/v2/',
    timeout: REQUEST_TIMEOUT_MS,
  }),
  endpoints: (build) => ({
    getPokemon: build.query<Pokemon, number>({
      query: (id) => `pokemon/${id}`,
      transformResponse: toPokemon,
      ...KEEP_FOR_SESSION,
    }),
    /** All Pokémon in catalog order, without special forms (Mega, Gigantamax, regional). */
    getSpecies: build.query<PokemonSpecies[], void>({
      query: () => 'pokemon-species?limit=10000',
      transformResponse: ({ results }: SpeciesListResponse) =>
        results.map(({ name, url }) => ({ id: getIdFromUrl(url), name })),
      ...KEEP_FOR_SESSION,
    }),
    getSpeciesDetails: build.query<SpeciesDetails, number>({
      query: (id) => `pokemon-species/${id}`,
      transformResponse: toSpeciesDetails,
      ...KEEP_FOR_SESSION,
    }),
    getEvolutionChain: build.query<EvolutionLink, number>({
      query: (chainId) => `evolution-chain/${chainId}`,
      transformResponse: ({ chain }: EvolutionChainResponse) => toEvolutionLink(chain),
      ...KEEP_FOR_SESSION,
    }),
    getIdsByType: build.query<number[], string>({
      query: (type) => `type/${type}`,
      transformResponse: ({ pokemon }: TypeResponse) =>
        pokemon.map((entry) => getIdFromUrl(entry.pokemon.url)),
      ...KEEP_FOR_SESSION,
    }),
    getIdsByGeneration: build.query<number[], number>({
      query: (generation) => `generation/${generation}`,
      transformResponse: (response: GenerationResponse) =>
        response.pokemon_species.map(({ url }) => getIdFromUrl(url)),
      ...KEEP_FOR_SESSION,
    }),
  }),
});

const { getPokemon, getSpecies, getEvolutionChain, getIdsByType, getIdsByGeneration } =
  baseApi.endpoints;
/** The answers stay in the cache without a subscribed component. */
const CACHE_ONLY = { subscribe: false };

// Each layer below reads the cache of the endpoints above it, so it is injected separately.
const matchesApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    /** The evolution tree with the details of every Pokémon in it. */
    getEvolution: build.query<EvolutionStage, number>({
      async queryFn(chainId, { dispatch }) {
        try {
          const root = await dispatch(
            getEvolutionChain.initiate(chainId, CACHE_ONLY),
          ).unwrap();
          const pokemons = await mapWithConcurrency(
            getChainIds(root),
            MAX_PARALLEL_DETAILS,
            (id) => dispatch(getPokemon.initiate(id, CACHE_ONLY)).unwrap(),
          );
          const pokemonById = new Map(pokemons.map((pokemon) => [pokemon.id, pokemon]));
          const toStage = ({ id, evolvesTo }: EvolutionLink): EvolutionStage => ({
            pokemon: pokemonById.get(id)!,
            evolvesTo: evolvesTo.map(toStage),
          });

          return { data: toStage(root) };
        } catch (error) {
          if (isRequestError(error)) return { error };
          throw error;
        }
      },
      ...KEEP_FOR_SESSION,
    }),
    /** Every Pokémon that fits all filters, in catalog order. */
    getMatches: build.query<PokemonSpecies[], PokemonFilters>({
      async queryFn({ name, type, generation }, { dispatch }) {
        try {
          const [species, typeIds, generationIds] = await Promise.all([
            dispatch(getSpecies.initiate(undefined, CACHE_ONLY)).unwrap(),
            type === null
              ? null
              : dispatch(getIdsByType.initiate(type, CACHE_ONLY)).unwrap(),
            generation === null
              ? null
              : dispatch(getIdsByGeneration.initiate(generation, CACHE_ONLY)).unwrap(),
          ]);

          return {
            data: species.filter(
              ({ id, name: speciesName }) =>
                matchesName(speciesName, name) &&
                (typeIds?.includes(id) ?? true) &&
                (generationIds?.includes(id) ?? true),
            ),
          };
        } catch (error) {
          if (isRequestError(error)) return { error };
          throw error;
        }
      },
    }),
  }),
});

const { getMatches } = matchesApi.endpoints;

export const pokeApi = matchesApi.injectEndpoints({
  endpoints: (build) => ({
    getPokemonPage: build.infiniteQuery<PokemonPage, PokemonFilters, number>({
      infiniteQueryOptions: {
        initialPageParam: 0,
        getNextPageParam: (lastPage) => lastPage.nextOffset ?? undefined,
      },
      async queryFn({ queryArg: filters, pageParam: offset }, { dispatch }) {
        try {
          const matches = await dispatch(
            getMatches.initiate(filters, CACHE_ONLY),
          ).unwrap();
          const nextOffset = offset + PAGE_SIZE;
          const items = await mapWithConcurrency(
            matches.slice(offset, nextOffset),
            MAX_PARALLEL_DETAILS,
            ({ id }) => dispatch(getPokemon.initiate(id, CACHE_ONLY)).unwrap(),
          );

          return {
            data: { items, nextOffset: nextOffset < matches.length ? nextOffset : null },
          };
        } catch (error) {
          if (isRequestError(error)) return { error };
          throw error;
        }
      },
    }),
  }),
});

export const {
  useGetEvolutionQuery,
  useGetMatchesQuery,
  useGetPokemonPageInfiniteQuery,
  useGetPokemonQuery,
  useGetSpeciesDetailsQuery,
} = pokeApi;
