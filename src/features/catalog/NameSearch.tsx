import { skipToken } from '@reduxjs/toolkit/query/react';
import { useId, useState, type KeyboardEvent, type RefObject } from 'react';
import { useGetMatchesQuery } from '../../services/pokeApi';
import type { PokemonFilters, PokemonSpecies } from '../../services/pokeApi.types';
import {
  formatName,
  formatNumber,
  matchesName,
  toSearchKey,
} from '../../utils/formatPokemon';
import filterStyles from './CatalogFilters.module.scss';
import styles from './NameSearch.module.scss';

const MAX_NAME_LENGTH = 30;
const MAX_SUGGESTIONS = 6;

/** Names that start with the text come first; both groups keep the catalog order. */
const getSuggestions = (matches: PokemonSpecies[], text: string) => {
  const key = toSearchKey(text);
  if (matches.length === 1 && toSearchKey(matches[0].name) === key) return [];

  const startsWithText = ({ name }: PokemonSpecies) => toSearchKey(name).startsWith(key);
  return [
    ...matches.filter(startsWithText),
    ...matches.filter((species) => !startsWithText(species)),
  ].slice(0, MAX_SUGGESTIONS);
};

interface NameSearchProps {
  filters: PokemonFilters;
  inputRef: RefObject<HTMLInputElement | null>;
  onType: (text: string) => void;
  onPick: (name: string) => void;
}

/** Search field with name suggestions; follows the ARIA combobox pattern. */
export const NameSearch = ({ filters, inputRef, onType, onPick }: NameSearchProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const listId = useId();

  const text = filters.name.trim();
  // The query depends only on the lists, so typing never waits for it. `currentData` is
  // empty while a new type or generation loads, so old names are never suggested.
  const {
    currentData: listed = [],
    isError,
    refetch,
  } = useGetMatchesQuery(text === '' ? skipToken : { ...filters, name: '' });
  const matches = listed.filter(({ name }) => matchesName(name, text));
  const suggestions = text === '' || isError ? [] : getSuggestions(matches, text);
  const isListVisible = isOpen && suggestions.length > 0;
  const getOptionId = (index: number) => `${listId}-${index}`;

  const close = () => {
    setIsOpen(false);
    setActiveIndex(-1);
  };

  const pick = ({ name }: PokemonSpecies) => {
    onPick(formatName(name));
    close();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    const { key } = event;

    if ((key === 'ArrowDown' || key === 'ArrowUp') && suggestions.length > 0) {
      event.preventDefault();
      setIsOpen(true);
      const last = suggestions.length - 1;
      if (key === 'ArrowDown') setActiveIndex(activeIndex >= last ? 0 : activeIndex + 1);
      else setActiveIndex(activeIndex <= 0 ? last : activeIndex - 1);
    } else if (key === 'Escape' && isListVisible) {
      // Without this the browser also clears the search field.
      event.preventDefault();
      close();
    } else if (key === 'Enter') {
      const active = isListVisible ? suggestions[activeIndex] : undefined;
      if (active) {
        event.preventDefault();
        pick(active);
      } else {
        close();
      }
    }
  };

  return (
    <div className={`${filterStyles.plate} ${filterStyles.search}`}>
      <input
        ref={inputRef}
        className={filterStyles.control}
        type="search"
        role="combobox"
        aria-label="Search by name"
        aria-autocomplete="list"
        aria-expanded={isListVisible}
        aria-controls={isListVisible ? listId : undefined}
        aria-activedescendant={
          isListVisible && activeIndex >= 0 ? getOptionId(activeIndex) : undefined
        }
        placeholder="Search by name…"
        maxLength={MAX_NAME_LENGTH}
        enterKeyHint="search"
        autoComplete="off"
        spellCheck={false}
        value={filters.name}
        onChange={(event) => {
          onType(event.target.value);
          setIsOpen(true);
          setActiveIndex(-1);
          // "Try again" reloads only the cards; the next letter reloads the names.
          if (isError) void refetch();
        }}
        onKeyDown={handleKeyDown}
        onBlur={close}
      />
      <button type="submit" className={filterStyles.submit} aria-label="Search">
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <circle cx="8.5" cy="8.5" r="5.75" />
          <path d="M12.8 12.8 17.5 17.5" />
        </svg>
      </button>
      {isListVisible && (
        <ul id={listId} className={styles.list} role="listbox" aria-label="Pokémon names">
          {suggestions.map((species, index) => (
            <li
              key={species.id}
              id={getOptionId(index)}
              className={styles.option}
              role="option"
              aria-selected={index === activeIndex}
              // Keeps the focus in the field, so the list stays open until the click.
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => pick(species)}
            >
              <span>{formatName(species.name)}</span>
              <span className={styles.number}>{formatNumber(species.id)}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
