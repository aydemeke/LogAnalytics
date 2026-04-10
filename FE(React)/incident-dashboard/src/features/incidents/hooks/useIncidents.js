import { useState, useEffect, useCallback } from 'react';
import { incidentService } from '../services/incidentService';
import { useAutoRefresh } from '../../../shared/hooks/useAutoRefresh';

const REFRESH_MS = 10_000;

/**
 * Fetches all incidents and keeps them fresh every 10 seconds.
 * Also exposes `upsertIncident` for the WebSocket hook to call
 * when a realtime event arrives — deduplication is done here so
 * the socket hook stays transport-only.
 */
export function useIncidents() {
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastRefreshed, setLastRefreshed] = useState(null);

  const load = useCallback(async () => {
    try {
      const data = await incidentService.getAll();
      console.log('[incidents] REST poll → received', data.length, 'incidents');
      setIncidents(data);
      setError(null);
      setLastRefreshed(new Date());
    } catch (err) {
      console.error('[incidents] REST poll failed:', err.message);
      setError(err.message ?? 'Failed to fetch incidents');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);
  useAutoRefresh(load, REFRESH_MS);

  /**
   * Called by useIncidentSocket on every WebSocket frame.
   * The backend publishes for BOTH new incidents (status=OPEN) and
   * re-analyzed ones (status changes OPEN→INVESTIGATING).
   *
   * Strategy — upsert by fingerprint ?? id:
   *   • No match  → prepend as a new incident (newest first)
   *   • Match      → replace in-place with the updated version
   *
   * Replacing instead of dropping is what drives chart re-renders:
   * useIncidentMetrics is memoized on `incidents`, so any list mutation
   * (prepend OR replace) triggers a recompute of all counts and chart data.
   */
  const upsertIncident = useCallback((incoming) => {
    setIncidents((prev) => {
      const key = incoming.fingerprint ?? String(incoming.id);
      const idx  = prev.findIndex(
        (i) => (i.fingerprint ?? String(i.id)) === key,
      );

      if (idx === -1) {
        console.log('[incidents] WS → new incident prepended:', key, '| total now:', prev.length + 1);
        return [incoming, ...prev];
      }

      console.log('[incidents] WS → existing incident updated in-place:', key, '| status:', incoming.status);
      const next = [...prev];
      next[idx] = incoming;
      return next;
    });
  }, []);

  return { incidents, loading, error, refresh: load, lastRefreshed, upsertIncident };
}
