import { useEffect, useRef } from 'react';

const PRELOAD_DISTANCE = '1000px';

/**
 * Invisible marker after the list. Mount it only while the next page may be
 * requested: each mount checks the position again, so short pages keep loading.
 */
export const InfiniteScrollTrigger = ({ onReach }: { onReach: () => void }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        // Several entries may arrive at once; only the last one is the current state.
        if (entries.at(-1)?.isIntersecting) onReach();
      },
      { rootMargin: `0px 0px ${PRELOAD_DISTANCE} 0px` },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [onReach]);

  return <div ref={ref} aria-hidden="true" />;
};
