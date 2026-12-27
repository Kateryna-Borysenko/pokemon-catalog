import { Mirrored, Mist, Particles } from './parts';

/** x, y, radius */
const ORBS: [number, number, number][] = [
  [140, 560, 15],
  [172, 800, 22],
  [124, 940, 12],
];

export const PsychicScene = () => (
  <>
    <Mist id="psychic" cy={1060} ry={230} />
    <g fill="none" stroke="var(--gem-light)">
      <ellipse cx="512" cy="1060" rx="380" ry="76" strokeWidth="3" opacity=".7" />
      <ellipse
        cx="512"
        cy="1060"
        rx="330"
        ry="60"
        strokeWidth="2"
        strokeDasharray="14 9"
        opacity=".8"
      />
      <ellipse cx="512" cy="1060" rx="250" ry="42" strokeWidth="2" opacity=".6" />
      <path
        d="M200 1080 512 1000 824 1080ZM200 1040 512 1120 824 1040Z"
        strokeWidth="1.8"
        opacity=".5"
      />
    </g>
    <Mirrored>
      {ORBS.map(([x, y, r]) => (
        <g key={y}>
          <circle cx={x} cy={y} r={r * 2} fill="url(#psychic-mist)" />
          <circle cx={x} cy={y} r={r} fill="var(--gem-mid)" />
          <circle cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.4} fill="var(--gem-light)" />
        </g>
      ))}
    </Mirrored>
    <Particles scale={1.5} rotate={false}>
      <path
        d="M0-10Q1.5-1.5 10 0 1.5 1.5 0 10-1.5 1.5-10 0-1.5-1.5 0-10Z"
        fill="#ffd8f8"
      />
    </Particles>
  </>
);
