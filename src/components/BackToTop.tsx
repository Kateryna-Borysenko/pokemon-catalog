import { useEffect, useId, useRef, useState } from 'react';
import styles from './BackToTop.module.scss';

const CRYSTAL = 'M50 6 88 28V72L50 94 12 72V28Z';

const scrollToTop = () => {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: reducedMotion ? 'instant' : 'smooth' });
};

/** Appears when the first screen of the page is scrolled away. */
export const BackToTop = () => {
  const firstScreenRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const id = useId();

  useEffect(() => {
    // Cheaper than a scroll listener: runs only when the first screen leaves or returns.
    const observer = new IntersectionObserver((entries) =>
      // Several entries may arrive at once; only the last one is the current state.
      setVisible(!entries.at(-1)?.isIntersecting),
    );
    if (firstScreenRef.current) observer.observe(firstScreenRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div ref={firstScreenRef} className={styles.firstScreen} aria-hidden="true" />
      <button
        type="button"
        className={styles.button}
        data-visible={visible}
        aria-label="Back to top"
        onClick={scrollToTop}
      >
        {/* Same blue gradient and gold contour as the wordmark and the moon. */}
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
          <path
            d={CRYSTAL}
            fill={`url(#${id}-blue)`}
            stroke={`url(#${id}-gold)`}
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <path
            d="M30 57 50 37 70 57"
            fill="none"
            stroke="#f0cd5a"
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </>
  );
};
