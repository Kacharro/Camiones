import { useEffect, useState } from "react";

export function useLocalStorageState<T>(key: string, initialState: T) {
  const getInitialState = () => {
    if (typeof window === "undefined") {
      return initialState;
    }

    const storedValue = window.localStorage.getItem(key);
    if (!storedValue) {
      return initialState;
    }

    try {
      return JSON.parse(storedValue) as T;
    } catch {
      return initialState;
    }
  };

  const [value, setValue] = useState<T>(getInitialState);

  useEffect(() => {
    window.localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue] as const;
}
