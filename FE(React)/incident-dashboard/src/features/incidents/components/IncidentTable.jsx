import { SeverityBadge, StatusBadge } from '../../../shared/ui';
import { EmptyState } from '../../../shared/components';
import { formatDate } from '../../../shared/utils/formatters';

const COLUMNS = ['#', 'Title', 'Description', 'Severity', 'Status', 'Fingerprint', 'Created', 'Updated'];

function sortNewestFirst(list) {
  return [...list].sort((a, b) => {
    const ta = a.createdAt ? new Date(a.createdAt).getTime() : 0;
    const tb = b.createdAt ? new Date(b.createdAt).getTime() : 0;
    return tb - ta;
  });
}

export function IncidentTable({ incidents }) {
  if (!incidents.length) {
    return <EmptyState title="No incidents" message="Your systems are running clean." />;
  }

  const sorted = sortNewestFirst(incidents);

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-700 shadow-lg">
      <table className="min-w-full divide-y divide-slate-700 text-sm">
        <thead className="bg-slate-800">
          <tr>
            {COLUMNS.map((col) => (
              <th
                key={col}
                className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-widest whitespace-nowrap"
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-700/60">
          {sorted.map((inc) => {
            const isCritical = inc.severity?.toUpperCase() === 'CRITICAL';
            return (
              <tr
                key={inc.id}
                className={
                  isCritical
                    ? 'bg-red-950/40 hover:bg-red-950/60 transition-colors'
                    : 'bg-slate-900 hover:bg-slate-800/60 transition-colors'
                }
              >
                <td className="px-4 py-3 font-mono text-xs text-slate-500 whitespace-nowrap">{inc.id}</td>
                <td className="px-4 py-3 font-semibold text-slate-100 max-w-[200px] truncate whitespace-nowrap">
                  {isCritical && <span className="mr-1.5 text-red-400">⚠</span>}
                  {inc.title ?? '—'}
                </td>
                <td className="px-4 py-3 text-slate-400 max-w-[260px] truncate whitespace-nowrap">
                  {inc.description ?? '—'}
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <SeverityBadge severity={inc.severity} />
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <StatusBadge status={inc.status} />
                </td>
                <td className="px-4 py-3 font-mono text-xs text-slate-500 max-w-[140px] truncate whitespace-nowrap">
                  {inc.fingerprint ?? '—'}
                </td>
                <td className="px-4 py-3 text-slate-400 text-xs whitespace-nowrap">{formatDate(inc.createdAt)}</td>
                <td className="px-4 py-3 text-slate-500 text-xs whitespace-nowrap">{formatDate(inc.updatedAt)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
