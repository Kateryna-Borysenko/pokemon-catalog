import { Mist, Particles } from './parts';

export const WaterScene = () => (
  <>
    <Mist id="water" cy={1080} />
    <path
      d="M70 1010Q150 950 230 1000T400 1010 570 1000 740 1005 960 985V1180H70Z"
      fill="#1c6fb8"
      opacity=".55"
    />
    <path
      d="M70 1050Q130 1100 220 1050T390 1055 560 1050 730 1060 960 1035V1180H70Z"
      fill="#1558a0"
      opacity=".85"
    />
    <path
      d="M70 1100Q170 1050 270 1098T470 1095 660 1100 820 1085 960 1100V1180H70Z"
      fill="#0b3a78"
    />
    <g
      fill="none"
      stroke="var(--gem-light)"
      strokeWidth="3.5"
      strokeLinecap="round"
      opacity=".8"
    >
      <path d="M84 1004Q150 952 230 1000T400 1010M640 1002Q740 1005 936 986" />
      <path
        d="M84 1062Q140 1096 220 1050T390 1055M700 1062Q800 1060 936 1038"
        opacity=".6"
      />
      <path d="M96 1088Q180 1056 270 1098M760 1092Q840 1082 930 1098" opacity=".5" />
    </g>
    <Particles scale={1.2} rotate={false}>
      <circle
        r="8"
        fill="var(--gem-light)"
        fillOpacity=".15"
        stroke="var(--gem-light)"
        strokeWidth="1.6"
      />
      <circle cx="-3" cy="-3" r="1.8" fill="#fff" />
    </Particles>
  </>
);
