import { Mirrored, Mist, Particles, Rocks } from './parts';

export const RockScene = () => (
  <>
    <Mist id="rock" />
    <Mirrored>
      <path
        d="M70 1180V850L120 820 156 880 190 900 212 980 300 1040 380 1070V1180Z"
        fill="#43372a"
      />
      <path
        d="M70 850 120 820 156 880 120 930 70 910ZM156 880 190 900 212 980 160 990 120 930Z"
        fill="#6b5a45"
      />
      <path
        d="M120 930 160 990 140 1060M160 990 212 980 300 1040"
        fill="none"
        stroke="#241c14"
        strokeWidth="4"
      />
      <Rocks body="#2c241b" lit="#9a8567" edge="#5f4f3c" />
      <path
        d="M236 1040 254 984 276 1040 256 1064ZM116 960 104 906 134 940 140 968Z"
        fill="#e0b566"
      />
      <path d="M254 984 276 1040 256 1064ZM104 906 134 940 140 968Z" fill="#a57432" />
    </Mirrored>
    <Particles>
      <path d="M-8-4 4-7 9 3-2 7Z" fill="#cbb48c" opacity=".7" />
    </Particles>
  </>
);
