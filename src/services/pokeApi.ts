import {
  createApi,
  fetchBaseQuery,
  type FetchBaseQueryError,
} from '@reduxjs/toolkit/query/react';
import { mapWithConcurrency } from '../utils/mapWithConcurrency';
import type {
  Pokemon,
  PokemonDetailsResponse,
  PokemonListResponse,
  PokemonPage,
} from './pokeApi.types';

const PAGE_SIZE = 20;
const MAX_PARALLEL_DETAILS = 6;
const REQUEST_TIMEOUT_MS = 15_000;
/** PokeAPI numbers special forms (Mega, Gigantamax, regional) from 10001. */
const FIRST_SPECIAL_FORM_ID = 10_001;

class RequestError extends Error {
  readonly details: FetchBaseQueryError;

  constructor(details: FetchBaseQueryError) {
    super('PokeAPI request failed');
    this.details = details;
  }
}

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

export const pokeApi = createApi({
  reducerPath: 'pokeApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://pokeapi.co/api/v2/',
    timeout: REQUEST_TIMEOUT_MS,
  }),
  endpoints: (build) => ({
    getPokemonPage: build.infiniteQuery<PokemonPage, void, number>({
      infiniteQueryOptions: {
        initialPageParam: 0,
        getNextPageParam: (lastPage) => lastPage.nextOffset ?? undefined,
      },
      async queryFn({ pageParam: offset }, _api, _extraOptions, baseQuery) {
        const request = async <T>(url: string) => {
          const { data, error } = await baseQuery(url);
          if (error) throw new RequestError(error);
          return data as T;
        };

        try {
          const list = await request<PokemonListResponse>(
            `pokemon?limit=${PAGE_SIZE}&offset=${offset}`,
          );
          const ids = list.results
            .map(({ url }) => getIdFromUrl(url))
            .filter((id) => id < FIRST_SPECIAL_FORM_ID);
          const items = await mapWithConcurrency(ids, MAX_PARALLEL_DETAILS, async (id) =>
            toPokemon(await request<PokemonDetailsResponse>(`pokemon/${id}`)),
          );
          const isLastPage = list.next === null || ids.length < list.results.length;

          return { data: { items, nextOffset: isLastPage ? null : offset + PAGE_SIZE } };
        } catch (error) {
          if (error instanceof RequestError) return { error: error.details };
          throw error;
        }
      },
    }),
  }),
});

export const { useGetPokemonPageInfiniteQuery } = pokeApi;
