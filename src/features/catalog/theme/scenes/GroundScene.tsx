import { Mirrored, Mist, Particles, Rocks } from './parts';

export const GroundScene = () => (
  <>
    <Mist id="ground" />
    <path d="M70 1020Q250 950 470 1040T954 990V1180H70Z" fill="#9a6630" opacity=".7" />
    <path d="M70 1080Q330 1010 560 1084T954 1050V1180H70Z" fill="#6d431c" />
    <path
      d="M84 1034Q250 970 440 1046M600 1060Q760 1060 940 1010M280 1052Q420 1050 540 1090"
      fill="none"
      stroke="#efc684"
      strokeWidth="2.5"
      opacity=".6"
    />
    <Mirrored>
      <Rocks body="#3a2110" lit="#a3703c" edge="#6a4220" />
    </Mirrored>
    <Particles>
      <circle r="6" fill="#ffd692" opacity=".6" />
    </Particles>
  </>
);
