/**
 * useIncidentSocket — WebSocket lifecycle manager.
 *
 * Responsibilities (only these):
 *   1. Create a STOMP client on mount, deactivate on unmount.
 *   2. Subscribe to /topic/incidents once connected.
 *   3. Parse each incoming frame and call `onIncident` callback.
 *   4. Track connection status for UI feedback.
 *   5. Reconnect automatically (delegated to @stomp/stompjs reconnectDelay).
 *
 * This hook owns NO incident state — it calls `onIncident` and lets
 * useIncidents decide what to do with the payload. Keeping transport
 * and state separate means you can swap STOMP for SSE/Polling without
 * touching useIncidents at all.
 */
import { useEffect, useRef, useState } from 'react';
import { createStompClient } from '../../../app/websocket';

export const SOCKET_STATUS = {
  CONNECTING:   'connecting',
  CONNECTED:    'connected',
  DISCONNECTED: 'disconnected',
};

const TOPIC = '/topic/incidents';

/**
 * @param {(incident: import('../types/incident').Incident) => void} onIncident
 */
export function useIncidentSocket(onIncident) {
  const [status, setStatus] = useState(SOCKET_STATUS.CONNECTING);

  // Always call the latest version of onIncident without restarting the
  // effect (which would reconnect the socket on every render cycle).
  const onIncidentRef = useRef(onIncident);
  useEffect(() => { onIncidentRef.current = onIncident; }, [onIncident]);

  useEffect(() => {
    const client = createStompClient();

    client.onConnect = () => {
      console.log('[WS] Connected to broker, subscribing to', TOPIC);
      setStatus(SOCKET_STATUS.CONNECTED);

      client.subscribe(TOPIC, (frame) => {
        console.log('[WS] Raw frame received:', frame.body);
        try {
          const incident = JSON.parse(frame.body);
          console.log('[WS] Parsed incident — id:', incident.id, 'fingerprint:', incident.fingerprint, 'status:', incident.status);
          onIncidentRef.current(incident);
        } catch (err) {
          console.error('[WS] Failed to parse frame body:', err, '\nRaw body:', frame.body);
        }
      });
    };

    // Both handlers fire before a reconnect attempt begins
    client.onDisconnect  = () => { console.warn('[WS] Disconnected'); setStatus(SOCKET_STATUS.DISCONNECTED); };
    client.onStompError  = (frame) => {
      console.error('[WS] STOMP error:', frame.headers?.message);
      setStatus(SOCKET_STATUS.DISCONNECTED);
    };
    client.onWebSocketError = (evt) => { console.error('[WS] WebSocket error:', evt); setStatus(SOCKET_STATUS.DISCONNECTED); };

    // Mark as connecting whenever a reconnect cycle starts
    client.onWebSocketClose = () => { console.warn('[WS] Socket closed, will reconnect…'); setStatus(SOCKET_STATUS.CONNECTING); };

    client.activate();

    return () => {
      client.deactivate();
    };
  }, []); // intentionally empty — runs once per mount

  return { socketStatus: status };
}
