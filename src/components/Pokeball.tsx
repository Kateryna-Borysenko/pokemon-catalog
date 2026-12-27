import { useId } from 'react';

export const Pokeball = ({ className }: { className?: string }) => {
  // The ball can be on the page twice (logo and loader), so gradient ids must differ.
  const id = useId();

  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-rim`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e3c27c" />
          <stop offset="1" stopColor="#7d5c25" />
        </linearGradient>
        <radialGradient id={`${id}-red`} cx=".35" cy=".25" r=".85">
          <stop offset="0" stopColor="#ff7a63" />
          <stop offset=".45" stopColor="#d8342a" />
          <stop offset="1" stopColor="#7d1013" />
        </radialGradient>
        <radialGradient id={`${id}-white`} cx=".35" cy=".1" r="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".55" stopColor="#e6e2da" />
          <stop offset="1" stopColor="#948d82" />
        </radialGradient>
      </defs>
      {/* The rim is as thin as the gold contour of the wordmark. */}
      <circle cx="50" cy="50" r="49" fill={`url(#${id}-rim)`} />
      <circle
        cx="50"
        cy="50"
        r="47.3"
        fill="#141416"
        style={{ r: 'var(--logo-ball-dark)' }}
      />
      <path
        d="M7.2 46A43 43 0 0 1 92.8 46H67A17.5 17.5 0 0 0 33 46Z"
        fill={`url(#${id}-red)`}
      />
      <path
        d="M7.2 54A43 43 0 0 0 92.8 54H67A17.5 17.5 0 0 1 33 54Z"
        fill={`url(#${id}-white)`}
      />
      <path d="M19 34Q28 17 46 15 32 22 26 36Z" fill="#fff" opacity=".5" />
      <circle cx="50" cy="50" r="14" fill={`url(#${id}-rim)`} />
      <circle cx="50" cy="50" r="12.3" fill="#141416" />
      <path d="M50 41V49L42 50Z" fill="#bfe3ff" />
      <path d="M50 41V49L58 50Z" fill="#ffffff" />
      <path d="M42 50 50 49V59Z" fill="#4c86c9" />
      <path d="M58 50 50 49V59Z" fill="#8fc2f2" />
    </svg>
  );
};
