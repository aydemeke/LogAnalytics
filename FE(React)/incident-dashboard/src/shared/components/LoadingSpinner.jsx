export function LoadingSpinner({ message = 'Loading…', size = 'md' }) {
  const ring = size === 'sm' ? 'h-5 w-5 border-2' : 'h-8 w-8 border-4';
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16">
      <div className={`relative ${ring.split(' ')[0]} ${ring.split(' ')[1]}`}>
        <div className={`absolute inset-0 rounded-full border-slate-700 ${ring}`} />
        <div className={`absolute inset-0 rounded-full border-t-cyan-400 animate-spin ${ring}`} />
      </div>
      {message && <p className="text-sm text-slate-400">{message}</p>}
    </div>
  );
}
