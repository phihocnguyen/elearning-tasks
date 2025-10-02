import { useEffect, useState, useRef } from 'react';
import { debounce } from 'lodash';

/**
 * Custom hook for debounced value
 * @param value - The value to debounce
 * @param delay - Delay in milliseconds (default: 1000ms)
 * @returns Debounced value
 */
export function useDebounce<T>(value: T, delay: number = 1000): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = debounce(() => {
      setDebouncedValue(value);
    }, delay);

    handler();

    return () => {
      handler.cancel();
    };
  }, [value, delay]);

  return debouncedValue;
}

export function useDebouncedCallback<T extends (...args: unknown[]) => unknown>(
  callback: T,
  delay: number = 1000
) {
  const callbackRef = useRef(callback);

  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  const debouncedCallback = useRef(
    debounce((...args: unknown[]) => {
      callbackRef.current(...args);
    }, delay)
  );

  useEffect(() => {
    const debounced = debouncedCallback.current;
    return () => {
      debounced.cancel();
    };
  }, []);

  return debouncedCallback.current;
}
