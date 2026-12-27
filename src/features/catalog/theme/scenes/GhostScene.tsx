import { Mirrored, Particles } from './parts';

/** cx, cy, rx, ry */
const HAZE: [number, number, number, number][] = [
  [150, 1060, 260, 90],
  [120, 900, 170, 60],
  [400, 1100, 240, 70],
  [130, 560, 130, 44],
];

/** x, y, scale */
const WISPS: [number, number, number][] = [
  [160, 600, 0.9],
  [140, 850, 1.3],
];

export const GhostScene = () => (
  <>
    <Mirrored>
      {HAZE.map(([x, y, rx, ry]) => (
        <ellipse
          key={`${x}-${y}`}
          cx={x}
          cy={y}
          rx={rx}
          ry={ry}
          fill="url(#ghost-mist)"
          opacity=".6"
        />
      ))}
      <path
        d="M84 1180V1010Q130 960 150 1030T230 1060 300 1090 390 1090 450 1120V1180Z"
        fill="#120b28"
        opacity=".85"
      />
      {WISPS.map(([x, y, size]) => (
        <g key={y} transform={`translate(${x} ${y}) scale(${size})`}>
          <circle r="42" fill="url(#ghost-mist)" />
          <path d="M0-34Q-4-14 14 2 18 22 0 24-18 22-14 2-10-6 0-34Z" fill="#9a7df0" />
          <path d="M0-8Q8 4 6 12 0 20-6 12-8 4 0-8Z" fill="#ece4ff" />
        </g>
      ))}
    </Mirrored>
    <Particles>
      <circle r="5" fill="#c9b8ff" opacity=".6" />
    </Particles>
  </>
);
