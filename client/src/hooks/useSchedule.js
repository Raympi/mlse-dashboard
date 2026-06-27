import { useState, useEffect } from 'react';

/**
 * Custom hook — fetches the Maple Leafs' current weekly schedule
 * from the Express backend, which proxies and caches the NHL API.
 *
 * @returns {{ games: Array, loading: boolean, error: string|null }}
 */
export function useSchedule() {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchSchedule() {
      try {
        const res = await fetch('/api/nhl/schedule');
        if (!res.ok) throw new Error(`Server error: ${res.status}`);
        const data = await res.json();
        if (!cancelled) {
          setGames(data.games ?? []);
        }
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchSchedule();
    return () => { cancelled = true; };
  }, []);

  return { games, loading, error };
}
