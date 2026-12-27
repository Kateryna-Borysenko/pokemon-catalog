import { Mist, Particles } from './parts';

export const NormalScene = () => (
  <>
    <Mist id="normal" />
    <path
      d="M70 1050Q240 960 430 1050T760 1040 954 1010V1180H70Z"
      fill="#7d725f"
      opacity=".6"
    />
    <path d="M70 1100Q260 1030 512 1100T954 1080V1180H70Z" fill="#474034" />
    <path
      d="M84 1094Q260 1032 512 1100T940 1080"
      fill="none"
      stroke="#e6dcc6"
      strokeWidth="2.5"
      opacity=".6"
    />
    <Particles>
      <circle r="5" fill="#f6eedd" opacity=".65" />
    </Particles>
  </>
);
