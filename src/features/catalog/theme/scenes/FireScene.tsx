import { Mirrored, Mist, Particles, Rocks } from './parts';

const CRACKS =
  'M134 1066 176 1074 206 1050M204 1056 250 1100 224 1146M250 1100 300 1092 366 1100M224 1146 176 1178M352 1128 384 1104M300 1092 262 1062';

export const FireScene = () => (
  <>
    <Mist id="fire" />
    <Mirrored>
      <Rocks body="#1d1110" lit="#4a2f2b" edge="#30190f" />
      <g fill="none" strokeLinejoin="round" strokeLinecap="round">
        <path d={CRACKS} stroke="#ff5a0a" strokeOpacity=".35" strokeWidth="16" />
        <path d={CRACKS} stroke="#ff8a1f" strokeWidth="5" />
        <path d={CRACKS} stroke="#ffe08a" strokeWidth="1.8" />
      </g>
    </Mirrored>
    <Particles>
      <ellipse rx="15" ry="7" fill="url(#fire-mist)" />
      <ellipse rx="10" ry="3.2" fill="#ff9a2e" />
      <ellipse rx="6" ry="1.7" fill="#ffe9a8" />
    </Particles>
  </>
);
