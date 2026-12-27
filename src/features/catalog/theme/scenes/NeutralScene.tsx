import { Mirrored, Mist, Particles } from './parts';

export const NeutralScene = () => (
  <>
    <Mist id="neutral" />
    <Mirrored>
      <path
        d="M70 1180 180 1020 300 1180ZM230 1180 330 1070 440 1180Z"
        fill="#2c3036"
        stroke="var(--line)"
        strokeWidth="2"
        strokeOpacity=".6"
      />
      <path d="M180 1020V1180H300ZM330 1070V1180H440Z" fill="#4a5058" opacity=".7" />
    </Mirrored>
    <Particles rotate={false}>
      <path d="M0-8 6 0 0 8-6 0Z" fill="#dfe4ea" opacity=".6" />
    </Particles>
  </>
);
