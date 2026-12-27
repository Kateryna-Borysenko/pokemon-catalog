export interface NamedApiResource {
  name: string;
  url: string;
}

export interface SpeciesListResponse {
  results: NamedApiResource[];
}

export interface TypeResponse {
  pokemon: { pokemon: NamedApiResource }[];
}

export interface GenerationResponse {
  pokemon_species: NamedApiResource[];
}

/** Only the fields of the PokeAPI response that the catalog reads. */
export interface PokemonDetailsResponse {
  id: number;
  height: number;
  weight: number;
  species: NamedApiResource;
  types: { slot: number; type: NamedApiResource }[];
  sprites: { other?: { home?: { front_default: string | null } } };
}

export interface Pokemon {
  id: number;
  name: string;
  /** Ordered by slot: the first one is the primary type. */
  types: string[];
  heightM: number;
  weightKg: number;
  imageUrl: string | null;
}

export interface PokemonSpecies {
  id: number;
  name: string;
}

export interface PokemonPage {
  items: Pokemon[];
  nextOffset: number | null;
}

/** Search criteria of the catalog; all of them apply together. */
export interface PokemonFilters {
  name: string;
  type: string | null;
  generation: number | null;
}
