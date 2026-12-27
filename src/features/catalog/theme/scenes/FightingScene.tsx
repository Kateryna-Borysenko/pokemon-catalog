import { Mirrored, Mist, Particles, Rocks } from './parts';

export const FightingScene = () => (
  <>
    <Mirrored>
      <path
        d="M512 720 82 560V640ZM512 720 82 760V800ZM512 720 82 960V1060ZM512 720 180 1172H290ZM512 720 160 330 210 290ZM512 720 82 420V470Z"
        fill="#ff8a5a"
        opacity=".16"
      />
    </Mirrored>
    <Mist id="fighting" />
    <Mirrored>
      <Rocks body="#2b0d0a" lit="#a34a38" edge="#66261c" />
      <path
        d="M212 1050 280 1000 262 960 330 1010 380 990 372 1050"
        fill="none"
        stroke="#ffb98f"
        strokeWidth="4"
        strokeLinejoin="round"
      />
    </Mirrored>
    <Particles scale={1.3}>
      <path d="M-9-3 3-6 9 2-3 5Z" fill="#f09a74" />
    </Particles>
  </>
);
