import { buildHeatmap } from '../../../shared/utils/dataUtils';

const SEV_CELL = {
  CRITICAL: 'bg-red-600/90 border-red-500',
  HIGH:     'bg-orange-500/80 border-orange-400',
  MEDIUM:   'bg-yellow-500/70 border-yellow-400',
  LOW:      'bg-green-600/60 border-green-500',
};

function HeatCell({ count, maxSeverity }) {
  if (count === 0) {
    return <div className="h-8 w-full rounded-sm bg-slate-800 border border-slate-700/50" title="0 incidents" />;
  }
  const cls = SEV_CELL[maxSeverity] ?? 'bg-cyan-600/70 border-cyan-500';
  return (
    <div
      title={`${count} incident${count !== 1 ? 's' : ''} — ${maxSeverity}`}
      className={`h-8 w-full rounded-sm border flex items-center justify-center text-[10px] font-bold text-white/90 cursor-default select-none ${cls}`}
    >
      {count > 9 ? '9+' : count}
    </div>
  );
}

export function ServiceHeatmap({ incidents }) {
  const { rows, timeBuckets } = buildHeatmap(incidents, 12);

  if (!rows.length) {
    return (
      <div className="flex h-28 items-center justify-center text-slate-500 text-sm">
        No service data available
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <div style={{ minWidth: `${12 * 52 + 120}px` }}>
        <div className="flex mb-1" style={{ paddingLeft: '120px' }}>
          {timeBuckets.map((b, i) => (
            <div key={i} className="flex-1 text-center text-[10px] text-slate-500 truncate px-0.5">
              {b.label}
            </div>
          ))}
        </div>
        <div className="space-y-1">
          {rows.map(row => (
            <div key={row.service} className="flex items-center gap-1">
              <div
                className="shrink-0 text-xs text-slate-400 font-medium truncate text-right pr-3"
                style={{ width: '120px' }}
                title={row.service}
              >
                {row.service}
              </div>
              {row.cells.map((cell, i) => (
                <div key={i} className="flex-1">
                  <HeatCell count={cell.count} maxSeverity={cell.maxSeverity} />
                </div>
              ))}
            </div>
          ))}
        </div>
        <div className="flex items-center gap-4 mt-4 pl-[120px] flex-wrap">
          {[
            { label: 'Critical', cls: 'bg-red-600' },
            { label: 'High',     cls: 'bg-orange-500' },
            { label: 'Medium',   cls: 'bg-yellow-500' },
            { label: 'Low',      cls: 'bg-green-600' },
            { label: 'None',     cls: 'bg-slate-800 border border-slate-700' },
          ].map(({ label, cls }) => (
            <div key={label} className="flex items-center gap-1.5">
              <div className={`h-3 w-3 rounded-sm ${cls}`} />
              <span className="text-[10px] text-slate-500">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
