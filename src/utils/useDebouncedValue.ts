import { useEffect, useState } from 'react';

/**
 * Follows `value` after a pause in its changes.
 * The returned setter applies a value at once, without the pause.
 */
export const useDebouncedValue = <T>(value: T, delayMs: number) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delayMs);
    return () => clearTimeout(timer);
  }, [value, delayMs]);

  return [debouncedValue, setDebouncedValue] as const;
};
