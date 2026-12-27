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
  abilities: { slot: number; is_hidden: boolean; ability: NamedApiResource | null }[];
  stats: { base_stat: number; stat: NamedApiResource }[];
  sprites: { other?: { home?: { front_default: string | null } } };
}

export interface SpeciesDetailsResponse {
  flavor_text_entries: { flavor_text: string; language: NamedApiResource }[];
  genera: { genus: string; language: NamedApiResource }[];
  generation: NamedApiResource | null;
  evolution_chain: { url: string } | null;
}

export interface ChainLinkResponse {
  species: NamedApiResource;
  evolves_to: ChainLinkResponse[];
}

export interface EvolutionChainResponse {
  chain: ChainLinkResponse;
}

export interface Pokemon {
  id: number;
  name: string;
  /** Ordered by slot: the first one is the primary type. */
  types: string[];
  heightM: number;
  weightKg: number;
  imageUrl: string | null;
  /** API slugs in slot order. */
  abilities: { name: string; isHidden: boolean }[];
  /** API slugs, such as "special-attack", in the order of the games. */
  stats: { name: string; value: number }[];
}

/** Every field may be missing in the API. */
export interface SpeciesDetails {
  description: string | null;
  /** For example "Seed Pokémon". */
  genus: string | null;
  generation: number | null;
  evolutionChainId: number | null;
}

export interface EvolutionLink {
  id: number;
  evolvesTo: EvolutionLink[];
}

export interface EvolutionStage {
  pokemon: Pokemon;
  evolvesTo: EvolutionStage[];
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
