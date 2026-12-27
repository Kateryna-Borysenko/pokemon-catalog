import {
  createApi,
  fetchBaseQuery,
  type FetchBaseQueryError,
} from '@reduxjs/toolkit/query/react';
import { matchesName } from '../utils/formatPokemon';
import { mapWithConcurrency } from '../utils/mapWithConcurrency';
import type {
  GenerationResponse,
  Pokemon,
  PokemonDetailsResponse,
  PokemonFilters,
  PokemonPage,
  PokemonSpecies,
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
});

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

const { getPokemon, getSpecies, getIdsByType, getIdsByGeneration } = baseApi.endpoints;
/** The answers stay in the cache without a subscribed component. */
const CACHE_ONLY = { subscribe: false };

// Each layer below reads the cache of the endpoints above it, so it is injected separately.
const matchesApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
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

export const { useGetMatchesQuery, useGetPokemonPageInfiniteQuery } = pokeApi;
