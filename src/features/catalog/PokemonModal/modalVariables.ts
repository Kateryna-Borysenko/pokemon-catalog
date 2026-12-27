import type { CSSProperties } from 'react';
import { getCardVariables, type CardTheme } from '../theme/typeThemes';

/** The colours of the card plus the metal, the plates and the gems of its frame. */
export const getModalVariables = (theme: CardTheme) =>
  ({
    ...getCardVariables(theme),
    '--card-plate': theme.plate,
    '--metal-highlight': theme.metal.highlight,
    '--metal-light': theme.metal.light,
    '--metal-base': theme.metal.base,
    '--metal-shade': theme.metal.shade,
    '--metal-deep': theme.metal.deep,
    '--gem-light': theme.gem.light,
    '--gem-mid': theme.gem.mid,
    '--gem-dark': theme.gem.dark,
  }) as CSSProperties;
