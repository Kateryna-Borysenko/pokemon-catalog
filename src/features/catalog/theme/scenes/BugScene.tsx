import { Mirrored, Mist, Particles } from './parts';
import { PLATES } from './shapes';

export const BugScene = () => (
  <>
    <Mist id="bug" />
    <Mirrored>
      <path d={PLATES} fill="#7d6a10" fillOpacity=".6" stroke="#efd95a" strokeWidth="3" />
      <path
        d="M84 560Q190 560 210 660 120 660 84 600ZM84 720Q170 700 200 780 120 800 84 760Z"
        fill="#5d8a22"
      />
      <path
        d="M84 580Q150 590 210 660M84 740Q140 740 200 780"
        fill="none"
        stroke="#d3e86a"
        strokeWidth="2.5"
      />
    </Mirrored>
    <Particles scale={1.1} rotate={false}>
      <circle r="12" fill="url(#bug-mist)" />
      <circle r="4" fill="#fdffc0" />
    </Particles>
  </>
);
