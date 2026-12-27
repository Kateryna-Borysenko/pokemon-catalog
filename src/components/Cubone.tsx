import { useId, useState } from 'react';
import styles from './Cubone.module.scss';

const OUTLINE = '#8a6434';
const DARK = '#2c1f1a';

/** Hand-drawn Cubone: it swings its bone and jumps when pressed. */
export const Cubone = () => {
  const [presses, setPresses] = useState(0);
  const id = useId();
  const skin = `url(#${id}-skin)`;
  const bone = `url(#${id}-bone)`;

  return (
    <button
      type="button"
      className={styles.button}
      aria-label="Make Cubone jump"
      onClick={() => setPresses(presses + 1)}
    >
      {/* A new key restarts the jump on every press. */}
      <span key={presses} className={presses > 0 ? styles.jump : undefined}>
        <svg className={styles.cubone} viewBox="0 32 212 220" aria-hidden="true">
          <defs>
            <linearGradient id={`${id}-skin`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#c8965a" />
              <stop offset="1" stopColor="#e2b97c" />
            </linearGradient>
            <radialGradient id={`${id}-bone`} cx=".45" cy=".25" r=".9">
              <stop offset="0" stopColor="#fffaf0" />
              <stop offset=".6" stopColor="#efe4c8" />
              <stop offset="1" stopColor="#c9b78f" />
            </radialGradient>
          </defs>
          <g
            stroke={OUTLINE}
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <g fill={skin}>
              <path d="M94 218C76 216 62 206 56 192 70 196 84 196 92 194Z" />
              <path d="M104 140C90 160 84 190 90 214 96 238 120 242 140 242 166 242 186 236 192 212 196 186 188 158 174 138Z" />
            </g>
            <ellipse cx="139" cy="192" rx="33" ry="40" fill="#f8ecd0" stroke="none" />
            <g fill={skin}>
              <path d="M174 146C190 148 206 164 207 181 203 190 194 188 189 181 184 173 178 168 172 164Z" />
              <ellipse cx="106" cy="239" rx="18" ry="9" />
              <ellipse cx="174" cy="239" rx="18" ry="9" />
            </g>
            <path
              d="M100 62C92 56 88 46 94 42 102 38 112 48 118 56 134 48 152 52 162 60 168 50 180 36 188 40 196 44 190 60 182 72 192 84 198 98 194 112 190 124 178 132 170 128 160 134 150 132 144 138 138 148 126 156 112 156 100 160 84 158 78 148 70 140 56 128 57 114 58 102 72 100 82 96 84 84 90 72 100 62Z"
              fill={bone}
            />
            <path
              d="M134 90C142 80 160 82 167 95 167 110 155 118 144 113 135 107 132 99 134 90Z"
              fill="#c8965a"
            />
            <path
              d="M98 128C106 120 118 126 119 136 112 143 101 140 98 128Z"
              fill={DARK}
              stroke="none"
            />
            <circle cx="151" cy="100" r="9" fill={DARK} stroke="none" />
            <circle cx="148" cy="96.5" r="3.5" fill="#fffaf0" stroke="none" />
            <path d="M136 87 163 91" fill="none" stroke={DARK} strokeWidth="5" />
            <g className={styles.arm}>
              <path
                d="M84 174 47 211C38 204 25 213 30 224 22 232 32 246 43 239 53 246 65 235 58 223L95 185Z"
                fill={bone}
              />
              <path
                d="M104 146C90 150 74 164 69 179 70 191 82 195 89 187 97 179 106 174 112 168Z"
                fill={skin}
              />
            </g>
          </g>
        </svg>
      </span>
    </button>
  );
};
