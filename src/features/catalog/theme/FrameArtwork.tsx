import { MIRROR_X } from './cardGeometry';
import type { CardTheme } from './typeThemes';

type Facet = 'bright' | 'side' | 'dim';

/** Outer bevel of the left half: every polygon is one flat facet of the metal. */
const FACETS: [Facet, string][] = [
  // Top corner bracket
  ['bright', '125,46 272,46 292,66 318,102 286,102 262,82 141,82'],
  ['side', '125,46 141,82 72,150 37,133'],
  ['bright', '37,133 72,150 72,262 37,290'],
  // Top rail
  ['dim', '292,66 512,66 512,102 318,102'],
  // Upper side rail and step
  ['dim', '37,290 57,274 57,476 37,492'],
  ['bright', '37,492 96,434 110,440 110,474 58,520 37,520'],
  // Middle rail
  ['side', '37,520 58,520 58,676 46,696 37,684'],
  ['dim', '46,696 58,676 58,850 46,836'],
  ['side', '37,828 58,852 58,980 37,980'],
  // Lower step and side rail
  ['bright', '37,980 58,980 110,1026 110,1060 96,1066 37,1008'],
  ['dim', '37,1008 57,1026 57,1238 37,1222'],
  // Bottom corner bracket
  ['bright', '37,1222 72,1250 72,1362 37,1380'],
  ['side', '37,1380 72,1362 141,1430 125,1467'],
  ['bright', '125,1467 141,1430 262,1430 286,1410 318,1410 295,1467'],
  ['dim', '295,1467 318,1410 400,1410 424,1436 512,1436 512,1467'],
];

/** Recessed panels filled with diagonal hatching. */
const HATCHED = [
  '240,110 362,110 318,155 262,155 230,182 230,122',
  '52,282 80,262 80,440 52,468',
  '52,1032 80,1060 80,1238 52,1218',
  '132,1184 284,1184 330,1226 122,1226',
  '206,1360 384,1360 420,1396 250,1396',
];

/** Double rails that outline the scene window. */
const RAILS = [
  'M512 296H330L268 284 222 238 108 352V466L82 492V986L108 1012V1142L136 1172H290',
  'M78 160V262M78 1062V1240',
];

/** Thin line under the stats plates. */
const ORNAMENTS = ['M206 1348H430L462 1382M420 1396H452'];

const HEADER_PLATE =
  '194,210 262,155 318,155 366,107 658,107 706,155 762,155 830,210 756,278 714,278 698,291 326,291 310,278 268,278';
const TYPE_PLATE = '262,1183 312,1131 712,1131 762,1183 712,1237 312,1237';
const STATS_LEFT = '154,1297 198,1252 506,1252 506,1343 198,1343';
const STATS_RIGHT = '870,1297 826,1252 518,1252 518,1343 826,1343';

const OUTER = 'M125 46H899L987 133V1380L899 1467H125L37 1380V133Z';
const WINDOW =
  'M268 284 222 238 108 352V466L82 492V986L108 1012V1142L136 1172H888L916 1142V1012L942 986V492L916 466V352L802 238 756 284Z';

const Gem = ({ cy, id }: { cy: number; id: string }) => (
  <g transform={`translate(512 ${cy})`}>
    <path d="M0-59 60 0 0 59-60 0Z" fill={`url(#${id}-metal-bright)`} />
    <path
      d="M0-59 60 0 0 59-60 0Z"
      fill="none"
      stroke={`url(#${id}-line)`}
      strokeWidth="3"
    />
    <path d="M0-47 44 0 0 47-44 0Z" fill="var(--deep)" />
    <path d="M0-42V-6L-36 0Z" fill="var(--gem-mid)" />
    <path d="M0-42V-6L36 0Z" fill="var(--gem-light)" />
    <path d="M-36 0 0-6V42Z" fill="var(--gem-dark)" />
    <path d="M36 0 0-6V42Z" fill="var(--gem-mid)" />
    <path d="M0-24 14-4 0 24-14-4Z" fill="var(--gem-light)" opacity=".75" />
  </g>
);

const Plate = ({ points, id }: { points: string; id: string }) => (
  <>
    <polygon points={points} fill="none" stroke="var(--deep)" strokeWidth="20" />
    <polygon
      points={points}
      fill="none"
      stroke={`url(#${id}-metal-bright)`}
      strokeWidth="13"
    />
    <polygon
      points={points}
      fill={`url(#${id}-plate)`}
      stroke={`url(#${id}-line)`}
      strokeWidth="3"
    />
  </>
);

const Diamond = ({ x, y, size = 16 }: { x: number; y: number; size?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(45)`}>
    <rect
      x={-size / 2}
      y={-size / 2}
      width={size}
      height={size}
      fill="var(--deep)"
      stroke="var(--line)"
      strokeWidth="3"
    />
    <rect
      x={-size / 5}
      y={-size / 5}
      width={size / 2.5}
      height={size / 2.5}
      fill="var(--gem-light)"
    />
  </g>
);

const LeftHalf = ({ id }: { id: string }) => (
  <>
    {HATCHED.map((points) => (
      <g key={points}>
        <polygon points={points} fill={`url(#${id}-metal-dim)`} />
        <polygon points={points} fill={`url(#${id}-hatch)`} />
        <polygon
          points={points}
          fill="none"
          stroke={`url(#${id}-line)`}
          strokeWidth="2.5"
        />
      </g>
    ))}
    {FACETS.map(([facet, points]) => (
      <polygon
        key={points}
        points={points}
        fill={`url(#${id}-metal-${facet})`}
        stroke="var(--highlight)"
        strokeOpacity=".55"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    ))}
    {RAILS.map((d) => (
      <g key={d} fill="none" strokeLinejoin="miter">
        <path d={d} stroke="var(--deep)" strokeWidth="18" />
        <path d={d} stroke={`url(#${id}-rail)`} strokeWidth="11" />
        <path d={d} stroke="var(--deep)" strokeWidth="4" />
        <path d={d} stroke={`url(#${id}-line)`} strokeWidth="2" />
      </g>
    ))}
    {ORNAMENTS.map((d) => (
      <g key={d} fill="none">
        <path d={d} stroke="var(--deep)" strokeWidth="7" />
        <path d={d} stroke={`url(#${id}-line)`} strokeWidth="3.5" />
      </g>
    ))}
  </>
);

/** Metal frame of one theme. The geometry is shared, only the colours differ. */
export const FrameArtwork = ({ theme: { id } }: { theme: CardTheme }) => (
  <>
    <path d={`${OUTER}${WINDOW}`} fillRule="evenodd" fill={`url(#${id}-body)`} />
    <LeftHalf id={id} />
    <g transform={MIRROR_X}>
      <LeftHalf id={id} />
    </g>
    <path d={OUTER} fill="none" stroke="var(--deep)" strokeWidth="3" />

    <Plate points={HEADER_PLATE} id={id} />
    <Plate points={TYPE_PLATE} id={id} />
    <Plate points={STATS_LEFT} id={id} />
    <Plate points={STATS_RIGHT} id={id} />

    <path
      d="M364 150H430M594 150H660M334 259H492M532 259H690M512 1237V1360"
      stroke="var(--line)"
      strokeWidth="2.5"
    />
    <Diamond x={512} y={259} size={20} />
    <Diamond x={512} y={1297} size={24} />

    <Gem cy={72} id={id} />
    <Gem cy={1436} id={id} />
  </>
);
