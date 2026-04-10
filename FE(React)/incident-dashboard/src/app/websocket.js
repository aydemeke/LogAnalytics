/**
 * STOMP client factory.
 *
 * Why a factory instead of a singleton module-level client:
 * React Strict Mode mounts components twice in dev, so a single
 * shared client would get activated/deactivated out of order.
 * The hook calls createStompClient() per mount and deactivates
 * on cleanup — each lifecycle is independent and correct.
 *
 * SockJS is used as the transport so the connection falls back
 * gracefully to long-polling when native WebSocket is blocked.
 */
import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';

const WS_URL          = 'http://localhost:8080/ws';
const RECONNECT_DELAY = 5_000; // ms between reconnect attempts

export function createStompClient() {
  return new Client({
    // SockJS wraps native WS with xhr-streaming / xhr-polling fallbacks
    webSocketFactory: () => new SockJS(WS_URL),
    reconnectDelay: RECONNECT_DELAY,
    debug: (msg) => console.debug('[STOMP]', msg),
  });
}
