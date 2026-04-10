import { StatusBadge } from '../../../shared/ui';
import { relativeTime } from '../../../shared/utils/formatters';

const SEV_DOT = {
  CRITICAL: 'bg-red-500 ring-red-500/40 ring-4 animate-pulse',
  HIGH:     'bg-orange-400 ring-orange-400/30 ring-2',
  MEDIUM:   'bg-yellow-400 ring-yellow-400/30 ring-2',
  LOW:      'bg-green-500 ring-green-500/30 ring-2',
};

const SEV_TITLE = {
  CRITICAL: 'text-red-300',
  HIGH:     'text-orange-300',
  MEDIUM:   'text-yellow-200',
  LOW:      'text-slate-200',
};

export function IncidentTimeline({ incidents }) {
  const sorted = [...incidents]
    .filter(i => i.createdAt)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 20);

  if (!sorted.length) {
    return (
      <div className="flex h-40 items-center justify-center text-slate-500 text-sm">
        No incidents to display
      </div>
    );
  }

  return (
    <ol>
      {sorted.map((inc, idx) => {
        const sev      = inc.severity?.toUpperCase() ?? 'LOW';
        const dotCls   = SEV_DOT[sev]   ?? SEV_DOT.LOW;
        const titleCls = SEV_TITLE[sev] ?? SEV_TITLE.LOW;
        const isLast   = idx === sorted.length - 1;

        return (
          <li key={inc.id} className="flex gap-4">
            <div className="flex flex-col items-center">
              <div className={`mt-1 h-3 w-3 rounded-full shrink-0 ${dotCls}`} />
              {!isLast && <div className="w-px flex-1 bg-slate-700 mt-1" />}
            </div>
            <div className="pb-5">
              <div className="flex items-center gap-2 flex-wrap">
                <span className={`text-sm font-semibold leading-tight ${titleCls}`}>
                  {inc.title ?? '(no title)'}
                </span>
                <StatusBadge status={inc.status} />
              </div>
              {inc.description && (
                <p className="mt-0.5 text-xs text-slate-500 line-clamp-2">{inc.description}</p>
              )}
              <p className="mt-1 text-[10px] text-slate-600 tabular-nums">
                {relativeTime(inc.createdAt)}
                {inc.fingerprint && (
                  <span className="ml-2 font-mono opacity-60">{inc.fingerprint.slice(0, 12)}</span>
                )}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
