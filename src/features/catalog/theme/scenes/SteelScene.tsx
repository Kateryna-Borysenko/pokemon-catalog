import { Mirrored, Mist, Particles } from './parts';
import { PLATES } from './shapes';

export const SteelScene = () => (
  <>
    <Mist id="steel" />
    <Mirrored>
      <path d={PLATES} fill="#2d3843" stroke="#a9bccd" strokeWidth="2.5" />
      <g fill="none" stroke="#9fb4c6">
        <circle cx="130" cy="640" r="62" strokeWidth="22" strokeDasharray="17 15.45" />
        <circle cx="130" cy="640" r="50" strokeWidth="14" />
        <circle cx="130" cy="640" r="22" strokeWidth="5" />
        <path
          d="M84 780H150L190 820V900L230 940M84 800H140L170 830V910"
          strokeWidth="3"
        />
      </g>
      <circle cx="230" cy="940" r="8" fill="#e8f3fb" />
    </Mirrored>
    <Particles>
      <path d="M-10 0H10M0-3V3" stroke="#f2f8fc" strokeWidth="2.5" />
    </Particles>
  </>
);
