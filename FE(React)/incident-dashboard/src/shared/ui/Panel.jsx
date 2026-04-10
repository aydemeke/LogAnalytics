/**
 * Dark-themed content card used throughout the observability UI.
 * Keeps border + background consistent across all feature sections.
 */
export function Panel({ children, className = '' }) {
  return (
    <div className={`rounded-xl border border-slate-800 bg-slate-900/60 p-5 shadow-lg ${className}`}>
      {children}
    </div>
  );
}
