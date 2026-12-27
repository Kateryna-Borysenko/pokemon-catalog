import type { CSSProperties } from 'react';
import { CARD_VIEW_BOX } from './cardGeometry';
import { FrameArtwork } from './FrameArtwork';
import { scenes } from './scenes';
import { cardThemes, type CardTheme } from './typeThemes';

const Stops = ({ stops }: { stops: [number, string][] }) =>
  stops.map(([offset, color]) => <stop key={offset} offset={offset} stopColor={color} />);

const ThemeDefs = ({ theme }: { theme: CardTheme }) => {
  const { id, metal, line, plate, gem, mist, aura } = theme;
  const Scene = scenes[id];
  const colors = {
    '--deep': metal.deep,
    '--highlight': metal.highlight,
    '--line': line,
    '--gem-light': gem.light,
    '--gem-mid': gem.mid,
    '--gem-dark': gem.dark,
  } as CSSProperties;

  return (
    <>
      <defs>
        <linearGradient id={`${id}-metal-bright`} x1="0" y1="0" x2="1" y2="1">
          <Stops
            stops={[
              [0, metal.light],
              [0.22, metal.highlight],
              [0.4, metal.light],
              [0.62, metal.base],
              [0.82, metal.light],
              [1, metal.shade],
            ]}
          />
        </linearGradient>
        <linearGradient id={`${id}-metal-side`} x1="0" y1="1" x2="1" y2="0">
          <Stops
            stops={[
              [0, metal.shade],
              [0.35, metal.base],
              [0.55, metal.light],
              [0.75, metal.base],
              [1, metal.shade],
            ]}
          />
        </linearGradient>
        <linearGradient id={`${id}-metal-dim`} x1="0" y1="0" x2="0" y2="1">
          <Stops
            stops={[
              [0, metal.base],
              [0.5, metal.shade],
              [1, metal.deep],
            ]}
          />
        </linearGradient>
        <linearGradient
          id={`${id}-rail`}
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="230"
          x2="0"
          y2="1180"
        >
          <Stops
            stops={[
              [0, metal.light],
              [0.2, metal.shade],
              [0.45, metal.highlight],
              [0.6, metal.base],
              [0.85, metal.light],
              [1, metal.base],
            ]}
          />
        </linearGradient>
        <linearGradient
          id={`${id}-line`}
          gradientUnits="userSpaceOnUse"
          x1="37"
          y1="46"
          x2="700"
          y2="1467"
        >
          <Stops
            stops={[
              [0, line],
              [0.25, metal.highlight],
              [0.5, line],
              [0.75, metal.highlight],
              [1, line],
            ]}
          />
        </linearGradient>
        <linearGradient id={`${id}-body`} x1="0" y1="0" x2="0" y2="1">
          <Stops
            stops={[
              [0, metal.shade],
              [0.16, metal.deep],
              [0.84, metal.deep],
              [1, metal.shade],
            ]}
          />
        </linearGradient>
        <radialGradient id={`${id}-plate`}>
          <Stops
            stops={[
              [0, metal.deep],
              [1, plate],
            ]}
          />
        </radialGradient>
        <radialGradient id={`${id}-mist`}>
          <stop offset="0" stopColor={mist} stopOpacity=".75" />
          <stop offset="1" stopColor={aura} stopOpacity="0" />
        </radialGradient>
        <pattern
          id={`${id}-hatch`}
          width="9"
          height="9"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-35)"
        >
          <path d="M0 2H9" stroke={metal.deep} strokeWidth="4" />
          <path d="M0 5.5H9" stroke={metal.light} strokeOpacity=".6" strokeWidth="1.4" />
        </pattern>
      </defs>
      <symbol id={`frame-${id}`} viewBox={CARD_VIEW_BOX}>
        <g style={colors}>
          <FrameArtwork theme={theme} />
        </g>
      </symbol>
      <symbol id={`scene-${id}`} viewBox={CARD_VIEW_BOX}>
        <g style={colors}>
          <Scene />
        </g>
      </symbol>
    </>
  );
};

/** Artwork shared by all cards. Render it once per page; cards reference it by id. */
export const CardSvgDefs = () => (
  <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
    {cardThemes.map((theme) => (
      <ThemeDefs key={theme.id} theme={theme} />
    ))}
  </svg>
);
