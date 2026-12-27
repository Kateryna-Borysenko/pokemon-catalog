import { useEffect, useId, useState } from 'react';
import styles from './ThemeToggle.module.scss';

type Theme = 'light' | 'dark';

const SUN =
  'M50 7 61.5 22.3 80.4 19.6 77.7 38.5 93 50 77.7 61.5 80.4 80.4 61.5 77.7 50 93 38.5 77.7 19.6 80.4 22.3 61.5 7 50 22.3 38.5 19.6 19.6 38.5 22.3Z';

const SunStone = () => (
  <svg viewBox="0 0 100 100" aria-hidden="true">
    {/* The amber edge keeps the yellow visible on a light header. */}
    <g strokeLinejoin="round">
      <path d={SUN} fill="#d18f00" stroke="#d18f00" strokeWidth="12" />
      <path d={SUN} fill="#ffd21f" stroke="#ffd21f" strokeWidth="4" />
    </g>
    <path d="M50 24 31 31 24 50 40 56 56 40Z" fill="#fff6b8" />
  </svg>
);

const MOON = 'M60 10A41 41 0 1 0 89 64A34 34 0 0 1 60 10Z';

/** Same blue gradient and gold contour as the wordmark. */
const MoonStone = () => {
  const id = useId();

  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-blue`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2f9be0" />
          <stop offset=".5" stopColor="#0f4f96" />
          <stop offset="1" stopColor="#061a3a" />
        </linearGradient>
        <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e3c27c" />
          <stop offset="1" stopColor="#7d5c25" />
        </linearGradient>
      </defs>
      <g strokeLinejoin="round">
        {/* The dark bottom of the moon would merge with the header without the contour. */}
        <path d={MOON} stroke={`url(#${id}-gold)`} strokeWidth="11" />
        <path
          d={MOON}
          fill={`url(#${id}-blue)`}
          stroke={`url(#${id}-blue)`}
          strokeWidth="5"
        />
      </g>
      <path d="M44 16 20 36 17 58 34 52Z" fill="#b9d8ff" />
    </svg>
  );
};

export const ThemeToggle = () => {
  // The script in index.html has already chosen the theme.
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.dataset.theme === 'light' ? 'light' : 'dark',
  );
  const nextTheme = theme === 'light' ? 'dark' : 'light';

  useEffect(() => {
    // The bar of a mobile browser takes the colour of the page.
    const pageColor = getComputedStyle(document.documentElement)
      .getPropertyValue('--color-page')
      .trim();
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', pageColor);
  }, [theme]);

  const toggle = () => {
    document.documentElement.dataset.theme = nextTheme;
    setTheme(nextTheme);
    try {
      localStorage.setItem('theme', nextTheme);
    } catch {
      // The storage is blocked: the theme works until the page is reloaded.
    }
  };

  return (
    <button
      type="button"
      className={styles.button}
      aria-label={`Switch to ${nextTheme} theme`}
      onClick={toggle}
    >
      <span className={`${styles.icon} ${styles.sun}`} data-active={theme === 'light'}>
        <SunStone />
      </span>
      <span className={`${styles.icon} ${styles.moon}`} data-active={theme === 'dark'}>
        <MoonStone />
      </span>
    </button>
  );
};
