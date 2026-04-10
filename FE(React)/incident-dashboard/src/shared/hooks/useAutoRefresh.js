/**
 * Polling hook — fires `callback` every `intervalMs` milliseconds.
 *
 * Uses a ref to always call the *latest* version of the callback
 * without restarting the interval (same pattern as React docs).
 * Interval is cleared on unmount automatically.
 *
 * @param {() => void} callback
 * @param {number}     intervalMs  Pass 0 or null to disable.
 */
import { useEffect, useRef } from 'react';

export function useAutoRefresh(callback, intervalMs) {
  const savedCallback = useRef(callback);

  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  useEffect(() => {
    if (!intervalMs) return;
    const id = setInterval(() => savedCallback.current(), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);
}
