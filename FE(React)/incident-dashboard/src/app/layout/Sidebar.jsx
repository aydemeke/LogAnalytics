/**
 * Sidebar navigation.
 * Currently hardcoded to "Incidents" as the active route.
 * When React Router is added, replace `active` with useLocation().
 */

const NAV_ITEMS = [
  { id: 'incidents', label: 'Incidents', icon: IncidentIcon, active: true  },
  { id: 'logs',      label: 'Logs',      icon: LogIcon,      active: false, soon: true },
  { id: 'alerts',    label: 'Alerts',    icon: AlertIcon,    active: false, soon: true },
  { id: 'settings',  label: 'Settings',  icon: SettingsIcon, active: false, soon: true },
];

function IncidentIcon() {
  return (
    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
    </svg>
  );
}

function LogIcon() {
  return (
    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414A1 1 0 0120 9.414V19a2 2 0 01-2 2z" />
    </svg>
  );
}

function AlertIcon() {
  return (
    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
    </svg>
  );
}

function SettingsIcon() {
  return (
    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

export function Sidebar() {
  return (
    <aside className="flex w-56 shrink-0 flex-col border-r border-slate-800 bg-slate-900">
      {/* Brand */}
      <div className="flex items-center gap-2.5 border-b border-slate-800 px-5 py-4">
        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-500/10 ring-1 ring-cyan-500/30">
          <span className="text-cyan-400 text-sm font-bold select-none">⬡</span>
        </div>
        <div>
          <p className="text-sm font-bold text-slate-100 leading-none">ObserveIQ</p>
          <p className="text-[10px] text-slate-500 mt-0.5">Observability Platform</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        <p className="px-2 pb-2 text-[10px] font-semibold uppercase tracking-widest text-slate-600">
          Monitor
        </p>
        {NAV_ITEMS.map(({ id, label, icon: Icon, active, soon }) => (
          <button
            key={id}
            disabled={soon}
            className={[
              'w-full flex items-center justify-between gap-2.5 rounded-lg px-3 py-2 text-sm transition',
              active
                ? 'bg-slate-800 text-slate-100 font-medium'
                : soon
                  ? 'text-slate-600 cursor-not-allowed'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200',
            ].join(' ')}
          >
            <span className="flex items-center gap-2.5">
              <Icon />
              {label}
            </span>
            {soon && (
              <span className="rounded text-[9px] font-semibold uppercase tracking-wide text-slate-600 bg-slate-800 px-1.5 py-0.5">
                Soon
              </span>
            )}
            {active && (
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
            )}
          </button>
        ))}
      </nav>

      {/* Footer */}
      <div className="border-t border-slate-800 px-5 py-3">
        <p className="text-[10px] text-slate-600">v1.0.0 · Spring Boot backend</p>
      </div>
    </aside>
  );
}
