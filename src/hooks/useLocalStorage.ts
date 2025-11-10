import { useState, useEffect } from 'react';

/**
 * A hook that synchronizes state with localStorage. When the key changes,
 * the value in localStorage will be updated accordingly.
 *
 * @param key Storage key
 * @param initialValue The default value if nothing exists in localStorage
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? (JSON.parse(item) as T) : initialValue;
    } catch (error) {
      console.warn('Failed to read localStorage key', key, error);
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.warn('Failed to write localStorage key', key, error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue] as const;
}