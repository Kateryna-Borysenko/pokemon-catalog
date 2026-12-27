import { Mirrored, Mist, Particles } from './parts';

/** x, y, angle, scale */
const LEAVES: [number, number, number, number][] = [
  [96, 540, -30, 0.9],
  [100, 640, 24, 1],
  [112, 760, -34, 1.1],
  [104, 850, 18, 1.2],
  [118, 960, -28, 1.35],
  [92, 1070, -6, 1.5],
];

export const GrassScene = () => (
  <>
    <Mist id="grass" />
    <path d="M70 1090Q290 1030 512 1096T954 1090V1180H70Z" fill="#0c3a1c" />
    <Mirrored>
      <path
        d="M96 1180C70 1040 150 940 96 800S130 620 92 520"
        fill="none"
        stroke="#1d5a2c"
        strokeWidth="9"
      />
      {LEAVES.map(([x, y, angle, size]) => (
        <g
          key={`${x}-${y}`}
          transform={`translate(${x} ${y}) rotate(${angle}) scale(${size})`}
        >
          <path d="M0 0Q34-34 92 0 34 34 0 0Z" fill="#2f8a3f" />
          <path d="M0 0Q34-34 92 0Z" fill="#63bb4e" />
          <path d="M0 0H84" stroke="#c9f08c" strokeWidth="2" />
        </g>
      ))}
      <path
        d="M190 1130Q190 1060 160 1020 214 1056 212 1130ZM250 1130Q262 1070 300 1040 280 1090 276 1130ZM330 1130Q336 1086 322 1060 354 1086 352 1130Z"
        fill="#3f9a42"
      />
    </Mirrored>
    <Particles scale={1.3}>
      <path d="M-9 0Q0-7 9 0 0 7-9 0Z" fill="#b8f07a" opacity=".85" />
    </Particles>
  </>
);
