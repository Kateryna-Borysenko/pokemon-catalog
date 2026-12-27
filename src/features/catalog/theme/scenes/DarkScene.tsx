import { Mirrored, Mist, Particles } from './parts';

export const DarkScene = () => (
  <>
    <path
      d="M800 372A86 86 0 1 0 862 520 70 70 0 1 1 800 372Z"
      fill="#c4c4d8"
      opacity=".75"
    />
    <Mist id="dark" />
    <Mirrored>
      <path
        d="M70 1180V800L112 930 134 860 166 1010 200 940 232 1060 280 1000 310 1090 370 1050 400 1110 470 1090 540 1120V1180Z"
        fill="#1b1b26"
      />
      <path
        d="M70 1180V930L104 1030 140 980 176 1090 226 1050 262 1120 330 1096 380 1130H540V1180Z"
        fill="#09090e"
      />
      <path
        d="M84 846 112 930 134 860 166 1010 200 940 232 1060 280 1000 310 1090 370 1050"
        fill="none"
        stroke="#8a8aa6"
        strokeWidth="2"
        opacity=".7"
      />
    </Mirrored>
    <Particles>
      <path d="M-9 0 0-3 9 0 0 3Z" fill="#b9b9d2" opacity=".7" />
    </Particles>
  </>
);
