export interface NamedApiResource {
  name: string;
  url: string;
}

export interface PokemonListResponse {
  next: string | null;
  results: NamedApiResource[];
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

export interface PokemonPage {
  items: Pokemon[];
  nextOffset: number | null;
}
