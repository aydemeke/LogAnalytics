import { Badge } from './Badge';

const STYLES = {
  OPEN:          'bg-blue-100 text-blue-800 ring-blue-400',
  INVESTIGATING: 'bg-yellow-100 text-yellow-800 ring-yellow-400',
  RESOLVED:      'bg-green-100 text-green-800 ring-green-400',
};

export function StatusBadge({ status }) {
  const norm = status?.toUpperCase() ?? 'OPEN';
  const cls  = STYLES[norm] ?? 'bg-gray-100 text-gray-600 ring-gray-300';
  return <Badge className={cls}>{norm}</Badge>;
}
