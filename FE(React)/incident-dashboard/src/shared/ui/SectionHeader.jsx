export function SectionHeader({ title, subtitle, children }) {
  return (
    <div className="mb-4 flex items-center justify-between">
      <div>
        <h2 className="text-[11px] font-semibold uppercase tracking-widest text-slate-500">
          {title}
        </h2>
        {subtitle && (
          <p className="text-[10px] text-slate-600 mt-0.5">{subtitle}</p>
        )}
      </div>
      {children && <div className="flex items-center gap-2">{children}</div>}
    </div>
  );
}
