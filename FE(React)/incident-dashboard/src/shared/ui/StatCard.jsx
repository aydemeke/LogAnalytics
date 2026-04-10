const ACCENT = {
  red:    { border: 'border-red-500',    text: 'text-red-400'    },
  orange: { border: 'border-orange-400', text: 'text-orange-300' },
  yellow: { border: 'border-yellow-400', text: 'text-yellow-300' },
  blue:   { border: 'border-blue-500',   text: 'text-blue-400'   },
  green:  { border: 'border-green-500',  text: 'text-green-400'  },
  cyan:   { border: 'border-cyan-500',   text: 'text-cyan-400'   },
  slate:  { border: 'border-slate-600',  text: 'text-slate-300'  },
};

export function StatCard({ label, value, sub, accent = 'slate' }) {
  const { border, text } = ACCENT[accent] ?? ACCENT.slate;
  return (
    <div className={`rounded-xl border-l-4 bg-slate-800/70 px-5 py-4 shadow-lg ${border}`}>
      <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-500">{label}</p>
      <p className={`mt-1 text-3xl font-bold tabular-nums ${text}`}>{value ?? '—'}</p>
      {sub && <p className="mt-1 text-[10px] text-slate-600">{sub}</p>}
    </div>
  );
}
