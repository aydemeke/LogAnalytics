/**
 * AppLayout — the persistent shell.
 *
 * Sidebar is fixed on the left; right side scrolls independently.
 * Layout is intentionally data-agnostic: it knows nothing about
 * incidents, loading states, or any feature domain.
 * Future: swap Sidebar for a top nav, or add a right panel — only this file changes.
 */
import { Sidebar } from './Sidebar';

export function AppLayout({ children }) {
  return (
    <div className="flex h-screen overflow-hidden bg-slate-950 text-slate-100 font-sans">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
