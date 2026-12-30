import { useId } from 'react';

interface Letter {
  char: string;
  size: number;
  /** Set for every letter: WebKit does not fit nested tspans to a `textLength`. */
  x: number;
  /** Baseline position: the letters follow a slight arc. */
  y: number;
  rotate: number;
}

const letter = (
  char: string,
  size: number,
  x: number,
  y: number,
  rotate: number,
): Letter => ({
  char,
  size,
  x,
  y,
  rotate,
});

const WORDS: Letter[][] = [
  [
    letter('P', 74, 12, 78, -7),
    letter('O', 56, 51.54, 73, -4),
    letter('K', 62, 82.72, 72, 3),
    letter('É', 56, 116.26, 70, -5),
    letter('M', 62, 138.56, 69, 2),
    letter('O', 54, 183.04, 68, -3),
    letter('N', 64, 212.94, 69, 4),
  ],
  [
    letter('C', 66, 290, 69, -4),
    letter('A', 56, 324.25, 68, 3),
    letter('T', 58, 359.57, 69, -4),
    letter('A', 56, 391.35, 70, 3),
    letter('L', 58, 426.68, 72, -3),
    letter('O', 54, 453.17, 73, 4),
    letter('G', 64, 487.89, 78, 6),
  ],
];

type Gradient = [offset: number, color: string][];

/** Letters: the golden shell of Squirtle. */
const FACE: Gradient = [
  [0, '#fff6dc'],
  [0.45, '#f0cd5a'],
  [1, '#d98a35'],
];
/** Outline: the background of the Water card. */
const OUTLINE: Gradient = [
  [0, '#2f9be0'],
  [0.5, '#0f4f96'],
  [1, '#061a3a'],
];
/** Contour: same gold and same thickness as the rim of the Pokeball logo. */
const CONTOUR: Gradient = [
  [0, '#e3c27c'],
  [1, '#7d5c25'],
];

/** Spots the outline does not reach: inside each O, between C-A and T-A. */
const OUTLINE_GAPS = [
  [68, 52],
  [199, 48],
  [472, 55],
  [314, 43],
  [388, 52],
];

const VerticalGradient = ({ id, stops }: { id: string; stops: Gradient }) => (
  <linearGradient id={id} gradientUnits="userSpaceOnUse" y1="18" y2="82" x2="0">
    {stops.map(([offset, color]) => (
      <stop key={offset} offset={offset} stopColor={color} />
    ))}
  </linearGradient>
);

const Words = () =>
  WORDS.map((letters, wordIndex) => (
    <text key={wordIndex}>
      {letters.map(({ char, size, x, y, rotate }, index) => (
        <tspan key={index} x={x} y={y} rotate={rotate} fontSize={size}>
          {char}
        </tspan>
      ))}
    </text>
  ));

export const Wordmark = ({ className }: { className?: string }) => {
  const id = useId();

  return (
    <svg
      className={className}
      viewBox="0 0 540 96"
      role="img"
      aria-label="Pokémon Catalog"
    >
      <defs>
        <VerticalGradient id={`${id}-contour`} stops={CONTOUR} />
        <VerticalGradient id={`${id}-outline`} stops={OUTLINE} />
        <VerticalGradient id={`${id}-face`} stops={FACE} />
      </defs>
      {/* Back to front: gold contour, blue outline, letters. */}
      <g fontFamily="'Luckiest Guy', sans-serif" strokeLinejoin="round">
        <g
          fill="none"
          stroke={`url(#${id}-contour)`}
          style={{ strokeWidth: 'var(--logo-contour)' }}
        >
          <Words />
        </g>
        <g fill="none" stroke={`url(#${id}-outline)`} strokeWidth="10">
          <Words />
        </g>
        {OUTLINE_GAPS.map(([cx, cy]) => (
          <circle key={cx} cx={cx} cy={cy} r="7" fill={`url(#${id}-outline)`} />
        ))}
        {/* The thin stroke keeps touching letters apart. */}
        <g fill={`url(#${id}-face)`} stroke={`url(#${id}-outline)`} strokeWidth="2.5">
          <Words />
        </g>
      </g>
    </svg>
  );
};
