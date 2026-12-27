import { Mirrored, Mist, Particles } from './parts';
import { CLOUD } from './shapes';

export const FlyingScene = () => (
  <>
    <Mist id="flying" cy={1060} ry={220} />
    <g fill="none" stroke="#f4faff" strokeWidth="4" strokeLinecap="round" opacity=".7">
      <path d="M84 560Q200 500 260 560 280 610 236 612 206 606 222 578" />
      <path d="M84 600Q150 580 190 610M84 860Q180 800 230 850" />
      <path d="M940 740Q810 670 760 736 746 786 790 784 816 776 800 752" />
      <path d="M940 780Q870 760 830 790M940 460Q860 420 810 450" />
    </g>
    <Mirrored>
      <path
        d={CLOUD}
        transform="translate(40 960) scale(1.1)"
        fill="#b8d6f5"
        opacity=".55"
      />
      <path d={CLOUD} transform="translate(180 1050)" fill="#dcecfb" opacity=".8" />
      <path
        d={CLOUD}
        transform="translate(30 1064) scale(1.1)"
        fill="#ffffff"
        opacity=".9"
      />
    </Mirrored>
    <Particles scale={1.5}>
      <path d="M-10 0Q0-5 10 0 0 3-10 0Z" fill="#fff" opacity=".8" />
    </Particles>
  </>
);
