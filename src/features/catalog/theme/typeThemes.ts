import type { CSSProperties } from 'react';

export type CardThemeId =
  | 'fire'
  | 'water'
  | 'grass'
  | 'ground'
  | 'electric'
  | 'ice'
  | 'psychic'
  | 'ghost'
  | 'dragon'
  | 'fairy'
  | 'rock'
  | 'steel'
  | 'flying'
  | 'poison'
  | 'bug'
  | 'dark'
  | 'fighting'
  | 'normal'
  | 'neutral';

export interface CardTheme {
  id: CardThemeId;
  metal: { highlight: string; light: string; base: string; shade: string; deep: string };
  /** Thin ornament lines and plate borders. */
  line: string;
  /** Dark fill of the text plates. */
  plate: string;
  background: { glow: string; mid: string; edge: string };
  gem: { light: string; mid: string; dark: string };
  text: { light: string; dark: string };
  /** Colour of the frame glow on hover. */
  aura: string;
  /** Soft light and haze inside the scene. */
  mist: string;
}

export const cardThemes: CardTheme[] = [
  {
    id: 'fire',
    metal: {
      highlight: '#ffd9b3',
      light: '#e8945c',
      base: '#b65a2c',
      shade: '#74300f',
      deep: '#2a0f07',
    },
    line: '#f2b661',
    plate: '#1c0d09',
    background: { glow: '#f27a14', mid: '#a93408', edge: '#350905' },
    gem: { light: '#ffe58a', mid: '#ff8c1f', dark: '#a12a08' },
    text: { light: '#fff0c9', dark: '#dfa859' },
    aura: '#ff7a2b',
    mist: '#ffb13d',
  },
  {
    id: 'water',
    metal: {
      highlight: '#f2f8ff',
      light: '#b9cbdc',
      base: '#7388a0',
      shade: '#3a4c63',
      deep: '#0a1522',
    },
    line: '#a9d4f5',
    plate: '#081320',
    background: { glow: '#2f9be0', mid: '#0f4f96', edge: '#061a3a' },
    gem: { light: '#d3f4ff', mid: '#3fa9f0', dark: '#0d4a94' },
    text: { light: '#f2faff', dark: '#a6cdea' },
    aura: '#49aef5',
    mist: '#7fd6ff',
  },
  {
    id: 'grass',
    metal: {
      highlight: '#dcf5cf',
      light: '#8cc48a',
      base: '#4a8756',
      shade: '#234d33',
      deep: '#081a10',
    },
    line: '#b5dc8a',
    plate: '#07150d',
    background: { glow: '#5fb040', mid: '#1d6b34', edge: '#06240f' },
    gem: { light: '#e6ffb0', mid: '#4fc65a', dark: '#14693a' },
    text: { light: '#f4ffe2', dark: '#b2d88c' },
    aura: '#5fd068',
    mist: '#b8f07a',
  },
  {
    id: 'ground',
    metal: {
      highlight: '#f6dfb8',
      light: '#c99f66',
      base: '#94683a',
      shade: '#553719',
      deep: '#1d1108',
    },
    line: '#e5c07f',
    plate: '#181009',
    background: { glow: '#d59a4a', mid: '#84501f', edge: '#2c180a' },
    gem: { light: '#ffe9b5', mid: '#d99a45', dark: '#7a4517' },
    text: { light: '#fff3d9', dark: '#dcb67a' },
    aura: '#e0a558',
    mist: '#ffd692',
  },
  {
    id: 'electric',
    metal: {
      highlight: '#fff6c4',
      light: '#f0cd5a',
      base: '#bf922a',
      shade: '#6e4d10',
      deep: '#211703',
    },
    line: '#ffe169',
    plate: '#171204',
    background: { glow: '#f0c21c', mid: '#8a6208', edge: '#2a1d04' },
    gem: { light: '#fffbd0', mid: '#ffd92e', dark: '#b57a06' },
    text: { light: '#fffbe0', dark: '#f0cc58' },
    aura: '#ffd83a',
    mist: '#fff08a',
  },
  {
    id: 'ice',
    metal: {
      highlight: '#ffffff',
      light: '#cdeef6',
      base: '#8dbfd0',
      shade: '#4a7f95',
      deep: '#0d2733',
    },
    line: '#c9f3ff',
    plate: '#0a1f2a',
    background: { glow: '#8fdcee', mid: '#3687a5', edge: '#0c3145' },
    gem: { light: '#ffffff', mid: '#9ce8fa', dark: '#3a93b5' },
    text: { light: '#ffffff', dark: '#bfe9f5' },
    aura: '#9beaff',
    mist: '#e2fbff',
  },
  {
    id: 'psychic',
    metal: {
      highlight: '#ffe0fb',
      light: '#d59be0',
      base: '#9558ad',
      shade: '#552b70',
      deep: '#1b0a2a',
    },
    line: '#eeb0f2',
    plate: '#160821',
    background: { glow: '#d052b8', mid: '#6f2490', edge: '#240a3c' },
    gem: { light: '#ffe3fb', mid: '#e36fdb', dark: '#7a2a9c' },
    text: { light: '#fff0fd', dark: '#dfadea' },
    aura: '#e070e8',
    mist: '#ffa9ee',
  },
  {
    id: 'ghost',
    metal: {
      highlight: '#cfc6e8',
      light: '#857aa8',
      base: '#514872',
      shade: '#2b2444',
      deep: '#0c0818',
    },
    line: '#a596d6',
    plate: '#0a0714',
    background: { glow: '#6a4fb0', mid: '#35236b', edge: '#0e0822' },
    gem: { light: '#e0d2ff', mid: '#8c6ae0', dark: '#38207a' },
    text: { light: '#f1ebff', dark: '#b0a2d8' },
    aura: '#8b6cf0',
    mist: '#a78cf5',
  },
  {
    id: 'dragon',
    metal: {
      highlight: '#d5e2ff',
      light: '#7f9de0',
      base: '#4561b0',
      shade: '#22346e',
      deep: '#080f2a',
    },
    line: '#92b2ff',
    plate: '#070c20',
    background: { glow: '#4a63e0', mid: '#26309a', edge: '#0a0e38' },
    gem: { light: '#d9e4ff', mid: '#5f86ff', dark: '#2430a0' },
    text: { light: '#eff4ff', dark: '#a3bcf5' },
    aura: '#5c7dff',
    mist: '#8fa8ff',
  },
  {
    id: 'fairy',
    metal: {
      highlight: '#fff0ec',
      light: '#f3bfb6',
      base: '#cf8a88',
      shade: '#8a4c56',
      deep: '#2b1119',
    },
    line: '#ffcfc8',
    plate: '#210e16',
    background: { glow: '#f59ac0', mid: '#b04a80', edge: '#451530' },
    gem: { light: '#fff2f8', mid: '#ff9fcb', dark: '#b84682' },
    text: { light: '#fff6f7', dark: '#f5c2c4' },
    aura: '#ff9fc8',
    mist: '#ffd6ea',
  },
  {
    id: 'rock',
    metal: {
      highlight: '#ece0cc',
      light: '#b3a188',
      base: '#7d6d58',
      shade: '#453a2e',
      deep: '#17120d',
    },
    line: '#d2bd97',
    plate: '#14100b',
    background: { glow: '#a88a5c', mid: '#5e4a34', edge: '#211810' },
    gem: { light: '#fff0cc', mid: '#c9a463', dark: '#6d4f28' },
    text: { light: '#faf3e4', dark: '#cdb893' },
    aura: '#c8a870',
    mist: '#e6cc9a',
  },
  {
    id: 'steel',
    metal: {
      highlight: '#ffffff',
      light: '#c3cbd3',
      base: '#848e99',
      shade: '#48515b',
      deep: '#12161b',
    },
    line: '#cdd9e4',
    plate: '#0e1216',
    background: { glow: '#8fa3b5', mid: '#465666', edge: '#161d25' },
    gem: { light: '#ffffff', mid: '#a8c4da', dark: '#4b6880' },
    text: { light: '#f8fbfd', dark: '#bccad6' },
    aura: '#b0cde4',
    mist: '#d6e6f2',
  },
  {
    id: 'flying',
    metal: {
      highlight: '#ffffff',
      light: '#c4d8f2',
      base: '#86a3cc',
      shade: '#475f8c',
      deep: '#111d36',
    },
    line: '#cfe3ff',
    plate: '#0e1930',
    background: { glow: '#8cc0f2', mid: '#4a78bd', edge: '#142a55' },
    gem: { light: '#ffffff', mid: '#9ccbff', dark: '#3f6fbe' },
    text: { light: '#ffffff', dark: '#c0d8f5' },
    aura: '#9ccbff',
    mist: '#e6f3ff',
  },
  {
    id: 'poison',
    metal: {
      highlight: '#f0d3ff',
      light: '#b382cc',
      base: '#7a4a96',
      shade: '#432359',
      deep: '#15081f',
    },
    line: '#d494ee',
    plate: '#12071a',
    background: { glow: '#a23fc4', mid: '#5a1c7c', edge: '#1e082e' },
    gem: { light: '#f3d0ff', mid: '#bb55e0', dark: '#5a1880' },
    text: { light: '#fbeeff', dark: '#cf9fe4' },
    aura: '#b957e6',
    mist: '#d783f5',
  },
  {
    id: 'bug',
    metal: {
      highlight: '#f6f2b4',
      light: '#c6b84c',
      base: '#87852a',
      shade: '#474c16',
      deep: '#151805',
    },
    line: '#dfd460',
    plate: '#111404',
    background: { glow: '#a9b52a', mid: '#59701a', edge: '#1b2608' },
    gem: { light: '#fffbb0', mid: '#e0b52c', dark: '#7d6a10' },
    text: { light: '#fcfbdc', dark: '#d5cd72' },
    aura: '#c5d13a',
    mist: '#e8ee7a',
  },
  {
    id: 'dark',
    metal: {
      highlight: '#c9c9d2',
      light: '#777884',
      base: '#474852',
      shade: '#26272f',
      deep: '#09090d',
    },
    line: '#9a9aa8',
    plate: '#08080b',
    background: { glow: '#50505f', mid: '#282833', edge: '#0a0a10' },
    gem: { light: '#e2e2f0', mid: '#7a7a94', dark: '#2b2b3c' },
    text: { light: '#f0f0f5', dark: '#a9a9b8' },
    aura: '#8a8aa6',
    mist: '#8f8fae',
  },
  {
    id: 'fighting',
    metal: {
      highlight: '#ffd6c4',
      light: '#d6816a',
      base: '#a04636',
      shade: '#5e2018',
      deep: '#200807',
    },
    line: '#eea07e',
    plate: '#180807',
    background: { glow: '#d0482c', mid: '#861f18', edge: '#2d0808' },
    gem: { light: '#ffd9b8', mid: '#ee6a3a', dark: '#8a1e12' },
    text: { light: '#fff0e6', dark: '#e2a587' },
    aura: '#f0603c',
    mist: '#ff9a68',
  },
  {
    id: 'normal',
    metal: {
      highlight: '#fbf6ee',
      light: '#cbc3b6',
      base: '#938b7e',
      shade: '#544e45',
      deep: '#1a1814',
    },
    line: '#ddd3c0',
    plate: '#151310',
    background: { glow: '#a89c86', mid: '#625a4c', edge: '#24201a' },
    gem: { light: '#ffffff', mid: '#d3c7b0', dark: '#7c705c' },
    text: { light: '#fcf8f0', dark: '#cfc5b2' },
    aura: '#d8ccb4',
    mist: '#efe6d2',
  },
  {
    id: 'neutral',
    metal: {
      highlight: '#eceef0',
      light: '#a9aeb4',
      base: '#70767d',
      shade: '#3d4248',
      deep: '#121417',
    },
    line: '#bfc5cc',
    plate: '#101214',
    background: { glow: '#747c86', mid: '#40464e', edge: '#171a1e' },
    gem: { light: '#ffffff', mid: '#b0b8c2', dark: '#5a626c' },
    text: { light: '#f6f7f8', dark: '#b9bfc6' },
    aura: '#aab4c0',
    mist: '#d5dbe2',
  },
];

const themesById = new Map<string, CardTheme>(
  cardThemes.map((theme) => [theme.id, theme]),
);
const neutralTheme = themesById.get('neutral')!;

/** Types without their own design (for example "stellar") get the neutral theme. */
export const getCardTheme = (primaryType: string | undefined): CardTheme =>
  themesById.get(primaryType ?? '') ?? neutralTheme;

/** Colours of a theme for the stylesheets of the card and of the modal window. */
export const getCardVariables = (theme: CardTheme) =>
  ({
    '--card-glow': theme.background.glow,
    '--card-mid': theme.background.mid,
    '--card-edge': theme.background.edge,
    '--card-line': theme.line,
    '--card-text-light': theme.text.light,
    '--card-text-dark': theme.text.dark,
    '--card-aura': theme.aura,
  }) as CSSProperties;
