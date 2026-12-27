import { Mirrored, Mist, Particles } from './parts';
import { CLOUD } from './shapes';

export const FairyScene = () => (
  <>
    <Mist id="fairy" cy={1080} ry={220} />
    <Mirrored>
      <g fill="#ffc4de">
        <path d={CLOUD} transform="translate(60 1010)" opacity=".5" />
        <path d={CLOUD} transform="translate(170 1062)" fill="#f58fbd" opacity=".75" />
        <path d={CLOUD} transform="translate(20 1080)" fill="#ffe0ee" opacity=".8" />
      </g>
      <path
        d="M84 640Q210 760 150 900T260 1040"
        fill="none"
        stroke="#ffe3f0"
        strokeWidth="3"
        strokeDasharray="2 12"
        strokeLinecap="round"
      />
    </Mirrored>
    <Particles scale={2.1} rotate={false}>
      <path
        d="M0-10Q1.5-1.5 10 0 1.5 1.5 0 10-1.5 1.5-10 0-1.5-1.5 0-10Z"
        fill="#fff4fa"
      />
    </Particles>
  </>
);
