import type { ReactNode } from 'react';
import { MIRROR_X } from '../cardGeometry';

/** Each rock is drawn as its lit facets over a darker silhouette. */
const ROCKS: { body: string; lit: string; edge: string }[] = [
  {
    body: '70,1010 84,972 118,954 180,990 206,1046 176,1072 70,1080',
    lit: '84,972 118,954 180,990 134,1006',
    edge: '134,1006 146,1062 176,1072 206,1046 180,990',
  },
  {
    body: '200,1050 236,1036 296,1034 342,1078 366,1098 250,1104',
    lit: '200,1050 236,1036 296,1034 262,1062',
    edge: '262,1062 296,1034 342,1078 318,1094',
  },
  {
    body: '70,1086 122,1070 204,1054 250,1096 222,1144 170,1180 70,1180',
    lit: '122,1070 204,1054 250,1096 176,1090',
    edge: '176,1090 250,1096 222,1144 190,1150',
  },
  {
    body: '222,1144 262,1096 316,1094 352,1128 340,1180 170,1180',
    lit: '262,1096 316,1094 352,1128 288,1118',
    edge: '288,1118 352,1128 340,1180 296,1180',
  },
  {
    body: '340,1110 392,1094 446,1090 496,1106 528,1102 540,1104 540,1180 330,1180',
    lit: '340,1110 392,1094 446,1090 424,1106',
    edge: '424,1106 446,1090 496,1106 528,1102 540,1124 460,1124',
  },
];

/** x, y, size, angle: scattered around the edges, away from the Pokémon. */
const PARTICLES: [number, number, number, number][] = [
  [208, 312, 9, 70],
  [152, 366, 6, 60],
  [846, 392, 13, 118],
  [802, 314, 5, 40],
  [190, 616, 4, 0],
  [158, 692, 6, 70],
  [886, 687, 9, 110],
  [168, 770, 12, 65],
  [822, 809, 9, 125],
  [237, 886, 8, 50],
  [770, 925, 24, 128],
  [308, 966, 9, 60],
  [640, 997, 7, 130],
  [104, 870, 8, 20],
  [914, 893, 8, 120],
  [186, 960, 5, 30],
  [868, 957, 8, 140],
  [510, 1045, 4, 0],
  [698, 940, 4, 120],
  [345, 988, 4, 60],
];

/** Draws the left half and its mirrored copy. */
export const Mirrored = ({ children }: { children: ReactNode }) => (
  <>
    {children}
    <g transform={MIRROR_X}>{children}</g>
  </>
);

export const Rocks = ({ body, lit, edge }: { body: string; lit: string; edge: string }) =>
  ROCKS.map((rock) => (
    <g key={rock.body}>
      <polygon points={rock.body} fill={body} />
      <polygon points={rock.lit} fill={lit} />
      <polygon points={rock.edge} fill={edge} />
    </g>
  ));

/** Places one shape at every particle point; `size` scales a shape drawn around 0,0. */
export const Particles = ({
  children,
  scale = 1,
  rotate = true,
}: {
  children: ReactNode;
  scale?: number;
  rotate?: boolean;
}) =>
  PARTICLES.map(([x, y, size, angle]) => (
    <g
      key={`${x}-${y}`}
      transform={`translate(${x} ${y}) rotate(${rotate ? angle : 0}) scale(${(size * scale) / 10})`}
    >
      {children}
    </g>
  ));

/** Soft light above the bottom of the scene. */
export const Mist = ({
  id,
  cy = 1120,
  ry = 190,
}: {
  id: string;
  cy?: number;
  ry?: number;
}) => <ellipse cx="512" cy={cy} rx="430" ry={ry} fill={`url(#${id}-mist)`} />;
