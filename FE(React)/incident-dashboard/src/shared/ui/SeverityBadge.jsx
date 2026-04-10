import { Badge } from './Badge';

const STYLES = {
  CRITICAL: 'bg-red-600 text-white ring-red-500 shadow-sm shadow-red-500/40 font-bold',
  HIGH:     'bg-orange-100 text-orange-800 ring-orange-400',
  MEDIUM:   'bg-yellow-100 text-yellow-800 ring-yellow-400',
  LOW:      'bg-green-100 text-green-800 ring-green-400',
};

export function SeverityBadge({ severity }) {
  const norm = severity?.toUpperCase() ?? 'LOW';
  const cls  = STYLES[norm] ?? 'bg-gray-100 text-gray-700 ring-gray-300';

  return (
    <Badge className={cls}>
      {norm === 'CRITICAL' && (
        <span className="relative flex h-1.5 w-1.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-white" />
        </span>
      )}
      {norm}
    </Badge>
  );
}
