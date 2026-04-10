/**
 * IncidentsContext — feature-level state distribution.
 *
 * Why context instead of prop drilling:
 * The incidents state (list, loading, error, refresh) is needed by
 * the page header, counter widgets, charts, timeline, and table —
 * passing it as props through each level creates brittle coupling.
 * The context boundary is the feature; components outside incidents/
 * never touch this context.
 */
import { createContext, useContext } from 'react';
import { useIncidents }      from '../hooks/useIncidents';
import { useIncidentSocket } from '../hooks/useIncidentSocket';

const IncidentsContext = createContext(null);

export function IncidentsProvider({ children }) {
  // REST polling — owns the incident list + upsertIncident mutator
  const { upsertIncident, ...rest } = useIncidents();

  // WebSocket — upserts on every realtime frame (new incident OR status update)
  const { socketStatus } = useIncidentSocket(upsertIncident);

  return (
    <IncidentsContext.Provider value={{ ...rest, socketStatus }}>
      {children}
    </IncidentsContext.Provider>
  );
}

export function useIncidentsContext() {
  const ctx = useContext(IncidentsContext);
  if (!ctx) throw new Error('useIncidentsContext must be used inside <IncidentsProvider>');
  return ctx;
}
