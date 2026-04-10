/**
 * Base badge primitive.
 * SeverityBadge and StatusBadge are built on top of this.
 * Never use this directly in feature code — use the typed variants.
 */
export function Badge({ children, className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${className}`}
    >
      {children}
    </span>
  );
}
