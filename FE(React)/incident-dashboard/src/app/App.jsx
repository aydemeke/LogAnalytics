/**
 * App root — composes the three layers:
 *   ErrorBoundary  → catches any render crash
 *   AppLayout      → persistent sidebar shell
 *   IncidentsProvider + IncidentsPage → first feature
 *
 * When routing is added later:
 *   <Router>
 *     <AppLayout>
 *       <Routes>
 *         <Route path="/incidents" element={<IncidentsProvider><IncidentsPage /></IncidentsProvider>} />
 *         <Route path="/logs"      element={<LogsProvider><LogsPage /></LogsProvider>} />
 *       </Routes>
 *     </AppLayout>
 *   </Router>
 */
import { ErrorBoundary }    from '../shared/components/ErrorBoundary';
import { AppLayout }        from './layout/AppLayout';
import { IncidentsProvider } from '../features/incidents/context/IncidentsContext';
import { IncidentsPage }    from '../features/incidents/pages/IncidentsPage';

export default function App() {
  return (
    <ErrorBoundary>
      <AppLayout>
        <IncidentsProvider>
          <IncidentsPage />
        </IncidentsProvider>
      </AppLayout>
    </ErrorBoundary>
  );
}
