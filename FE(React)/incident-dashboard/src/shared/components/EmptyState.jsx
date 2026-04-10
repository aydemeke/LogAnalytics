export function EmptyState({ title = 'No data', message = 'Nothing to display here.' }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-3">
      <div className="h-10 w-10 rounded-full border-2 border-dashed border-slate-700 flex items-center justify-center">
        <span className="text-slate-600 text-lg select-none">—</span>
      </div>
      <p className="text-slate-400 text-sm font-medium">{title}</p>
      <p className="text-slate-600 text-xs">{message}</p>
    </div>
  );
}
