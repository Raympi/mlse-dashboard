import { useState, useEffect } from 'react';

/**
 * Custom hook — fetches Atlantic Division NHL standings
 * from the Express backend, which proxies and caches the NHL API.
 *
 * @returns {{ standings: Array, loading: boolean, error: string|null }}
 */
export function useStandings() {
  const [standings, setStandings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchStandings() {
      try {
        const res = await fetch('/api/nhl/standings');
        if (!res.ok) throw new Error(`Server error: ${res.status}`);
        const data = await res.json();
        if (!cancelled) {
          setStandings(data.standings ?? []);
        }
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchStandings();
    return () => { cancelled = true; };
  }, []);

  return { standings, loading, error };
}
