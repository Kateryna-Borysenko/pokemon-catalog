import { Mirrored, Mist, Particles } from './parts';

/** Tip x, tip y, half width */
const SHARDS: [number, number, number][] = [
  [196, 960, 32],
  [108, 830, 42],
  [160, 1000, 36],
  [262, 1030, 34],
  [330, 1072, 26],
  [396, 1098, 22],
];

export const IceScene = () => (
  <>
    <Mist id="ice" />
    <Mirrored>
      {SHARDS.map(([x, y, width]) => (
        <g key={x}>
          <path
            d={`M${x} ${y}L${x + width} ${y + width * 1.6}V1180H${x - width}V${y + width * 1.6}Z`}
            fill="#4fa3bf"
          />
          <path
            d={`M${x} ${y}L${x - width} ${y + width * 1.6}V1180H${x - width * 0.2}Z`}
            fill="#d5f6fd"
          />
          <path
            d={`M${x} ${y}L${x + width * 0.45} ${y + width * 2}V1180H${x - width * 0.2}Z`}
            fill="#8fd4e6"
          />
        </g>
      ))}
    </Mirrored>
    <Particles scale={1.7}>
      <path
        d="M-9 0H9M-4.5-7.8 4.5 7.800M4.5-7.8-4.5 7.8"
        stroke="#f2fdff"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </Particles>
  </>
);
