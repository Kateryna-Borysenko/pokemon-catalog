import { Mirrored, Mist, Particles } from './parts';

export const ElectricScene = () => (
  <>
    <Mist id="electric" />
    <Mirrored>
      {[0, 1].map((layer) => (
        <path
          key={layer}
          d="M150 400 112 560H160L100 760 150 750 108 940 226 700H172L232 540H178L214 400Z"
          fill={layer ? '#ffe95c' : 'none'}
          stroke={layer ? '#fffbd8' : '#ffcf1a'}
          strokeWidth={layer ? 3 : 22}
          strokeOpacity={layer ? 1 : 0.22}
          strokeLinejoin="round"
        />
      ))}
      <path
        d="M84 1120 160 1060 190 1092 270 1040 300 1100 380 1082 410 1118"
        fill="none"
        stroke="#ffc21a"
        strokeWidth="14"
        opacity=".25"
      />
      <path
        d="M84 1120 160 1060 190 1092 270 1040 300 1100 380 1082 410 1118"
        fill="none"
        stroke="#fff3a0"
        strokeWidth="3.5"
      />
    </Mirrored>
    <Particles scale={1.3}>
      <path d="M-10 1 1-5-1-1 10-1-1 5 1 1Z" fill="#fff08a" />
    </Particles>
  </>
);
