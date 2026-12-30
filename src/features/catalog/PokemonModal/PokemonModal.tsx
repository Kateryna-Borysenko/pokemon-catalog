import { useEffect, useRef, type MouseEvent } from 'react';
import { ErrorMessage } from '../../../components/ErrorMessage';
import { Loader } from '../../../components/Loader';
import { useGetPokemonQuery } from '../../../services/pokeApi';
import { formatName } from '../../../utils/formatPokemon';
import { getCardTheme } from '../theme/typeThemes';
import { AlbumLayout } from './AlbumLayout';
import { getModalVariables } from './modalVariables';
import styles from './PokemonModal.module.scss';

interface PokemonModalProps {
  pokemonId: number;
  isOpen: boolean;
  openedByKeyboard: boolean;
  onSelect: (id: number) => void;
  onClose: () => void;
}

export const PokemonModal = ({
  pokemonId,
  isOpen,
  openedByKeyboard,
  onSelect,
  onClose,
}: PokemonModalProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const pressedOutsideRef = useRef(false);
  // The catalog has already loaded this Pokémon, so the answer comes from the cache.
  const {
    currentData: pokemon,
    isError,
    isFetching,
    refetch,
  } = useGetPokemonQuery(pokemonId);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!isOpen || !dialog || dialog.open) return;
    dialog.showModal();
    // The browser focuses the close button. After a click or a tap its outline is only
    // noise, so the window itself takes the focus; Tab still goes to the button first.
    if (!openedByKeyboard) dialog.focus({ preventScroll: true });
    // The window keeps the scroll position of the Pokémon that was open before.
    scrollerRef.current?.scrollTo({ top: 0 });
  }, [isOpen, openedByKeyboard]);

  const isOutside = ({ target }: MouseEvent) => target === dialogRef.current;

  const select = (id: number) => {
    if (id === pokemonId) return;
    // The pressed button disappears while the new data loads, so focus needs a new place.
    scrollerRef.current?.focus({ preventScroll: true });
    scrollerRef.current?.scrollTo({ top: 0 });
    onSelect(id);
  };

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      tabIndex={-1}
      style={getModalVariables(getCardTheme(pokemon?.types[0]))}
      aria-label={pokemon ? formatName(pokemon.name) : 'Pokémon details'}
      onClose={onClose}
      // A press that starts inside, such as a text selection, must not close the window.
      onPointerDown={(event) => {
        pressedOutsideRef.current = isOutside(event);
      }}
      onClick={(event) => {
        if (pressedOutsideRef.current && isOutside(event)) dialogRef.current?.close();
      }}
    >
      <button
        type="button"
        className={styles.close}
        aria-label="Close"
        onClick={() => dialogRef.current?.close()}
      >
        <svg viewBox="0 0 40 40" aria-hidden="true">
          <path d="M12 2H28L38 12V28L28 38H12L2 28V12Z" />
          <path d="M14 14 26 26M26 14 14 26" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      </button>
      {pokemon ? (
        <AlbumLayout pokemon={pokemon} scrollerRef={scrollerRef} onSelect={select} />
      ) : isError && !isFetching ? (
        <ErrorMessage message="We couldn't load this Pokémon." onRetry={refetch} />
      ) : (
        <Loader label="Loading Pokémon…" />
      )}
    </dialog>
  );
};
