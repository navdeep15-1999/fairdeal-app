import { useEffect, useState } from 'react';

/** Simulated network latency so skeleton loaders can be seen. Resets when `key` changes. */
export function useFakeLoad(ms = 900, key: unknown = 0) {
  const [loadedKey, setLoadedKey] = useState<unknown>(null);
  useEffect(() => {
    const t = setTimeout(() => setLoadedKey(key), ms);
    return () => clearTimeout(t);
  }, [ms, key]);
  return loadedKey !== key;
}

/** Counts down to the end of the current day (deal of the day). */
export function useCountdown() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const end = new Date(now);
  end.setHours(23, 59, 59, 999);
  const left = Math.max(0, end.getTime() - now);
  const pad = (n: number) => String(n).padStart(2, '0');
  return {
    h: pad(Math.floor(left / 3_600_000)),
    m: pad(Math.floor((left % 3_600_000) / 60_000)),
    s: pad(Math.floor((left % 60_000) / 1000)),
  };
}
