import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const COLORS = {
  CRITICAL: '#dc2626',
  HIGH:     '#ea580c',
  MEDIUM:   '#ca8a04',
  LOW:      '#16a34a',
};

const CenterLabel = ({ cx, cy, total }) => (
  <>
    <text x={cx} y={cy - 8} textAnchor="middle" fill="#f1f5f9" fontSize={28} fontWeight={700}>{total}</text>
    <text x={cx} y={cy + 14} textAnchor="middle" fill="#94a3b8" fontSize={11}>total</text>
  </>
);

const ChartTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const { name, value } = payload[0];
  return (
    <div className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-xs shadow-xl">
      <span className="font-bold text-slate-200">{name}</span>
      <span className="ml-2 text-slate-400">{value} incident{value !== 1 ? 's' : ''}</span>
    </div>
  );
};

export function SeverityDonut({ data }) {
  const nonEmpty = data.filter(d => d.value > 0);
  const total    = data.reduce((s, d) => s + d.value, 0);

  if (!nonEmpty.length) {
    return (
      <div className="flex h-[220px] items-center justify-center text-slate-500 text-sm">
        No incident data
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={220}>
      <PieChart>
        <Pie
          data={nonEmpty}
          cx="50%" cy="50%"
          innerRadius={65} outerRadius={95}
          paddingAngle={3}
          dataKey="value"
          labelLine={false}
          label={(props) => <CenterLabel {...props} total={total} />}
        >
          {nonEmpty.map(entry => (
            <Cell key={entry.name} fill={COLORS[entry.name] ?? '#64748b'} stroke="transparent" />
          ))}
        </Pie>
        <Tooltip content={<ChartTooltip />} />
        <Legend
          iconType="circle"
          iconSize={8}
          formatter={(v) => <span style={{ color: '#94a3b8', fontSize: 11 }}>{v}</span>}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}
