import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, ReferenceLine } from 'recharts';

const ChartTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-xs shadow-xl">
      <p className="text-slate-400 mb-1">{label}</p>
      <p className="font-bold text-slate-200">
        {payload[0].value} incident{payload[0].value !== 1 ? 's' : ''}
      </p>
      {payload[0].payload.hasCritical && (
        <p className="text-red-400 mt-0.5">⚠ includes CRITICAL</p>
      )}
    </div>
  );
};

export function IncidentsBarChart({ data }) {
  const max = Math.max(...data.map(d => d.count), 1);
  const tickInterval = Math.ceil(data.length / 6);

  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} margin={{ top: 8, right: 4, left: -24, bottom: 0 }} barCategoryGap="30%">
        <XAxis
          dataKey="label"
          tick={{ fill: '#475569', fontSize: 10 }}
          tickLine={false} axisLine={false}
          interval={tickInterval - 1}
        />
        <YAxis
          tick={{ fill: '#475569', fontSize: 10 }}
          tickLine={false} axisLine={false}
          allowDecimals={false}
          domain={[0, max + 1]}
        />
        <Tooltip content={<ChartTooltip />} cursor={{ fill: 'rgba(148,163,184,0.07)' }} />
        {max > 0 && <ReferenceLine y={max} stroke="#334155" strokeDasharray="3 3" />}
        <Bar dataKey="count" radius={[3, 3, 0, 0]}>
          {data.map((entry, idx) => (
            <Cell
              key={idx}
              fill={entry.hasCritical ? '#dc2626' : entry.count > 0 ? '#06b6d4' : '#1e293b'}
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
