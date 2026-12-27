import { Mirrored, Particles } from './parts';

/** x, y, radius */
const ORBS: [number, number, number][] = [
  [140, 560, 15],
  [172, 800, 22],
  [124, 940, 12],
];

/** cx, cy, rx, ry */
const HAZE: [number, number, number, number][] = [
  [150, 1060, 260, 90],
  [120, 900, 170, 60],
  [400, 1100, 240, 70],
  [130, 560, 130, 44],
];

export const PoisonScene = () => (
  <>
    <Mirrored>
      {HAZE.map(([x, y, rx, ry]) => (
        <ellipse
          key={`${x}-${y}`}
          cx={x}
          cy={y}
          rx={rx}
          ry={ry}
          fill="url(#poison-mist)"
          opacity=".5"
        />
      ))}
    </Mirrored>
    <path
      d="M70 1070Q130 1030 190 1066T320 1080 450 1086 580 1080 710 1084 840 1056 954 1070V1180H70Z"
      fill="#3d0f5a"
    />
    <path
      d="M84 1068Q130 1032 190 1066T320 1080 450 1086 580 1080 710 1084 840 1056 940 1068"
      fill="none"
      stroke="#e29bff"
      strokeWidth="4"
    />
    <Mirrored>
      {ORBS.map(([x, y, r]) => (
        <g key={y}>
          <circle
            cx={x + 14}
            cy={y + 90}
            r={r}
            fill="#8a2fb0"
            fillOpacity=".7"
            stroke="#eab5ff"
            strokeWidth="2.5"
          />
          <circle
            cx={x + 14 - r * 0.35}
            cy={y + 90 - r * 0.35}
            r={r * 0.22}
            fill="#fff"
          />
        </g>
      ))}
    </Mirrored>
    <Particles rotate={false}>
      <circle r="7" fill="none" stroke="#e6a8ff" strokeWidth="2" />
    </Particles>
  </>
);
