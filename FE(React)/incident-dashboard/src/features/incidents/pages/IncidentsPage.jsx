/**
 * IncidentsPage — orchestrates layout, delegates everything else.
 *
 * This component has ONE job: arrange sections on screen.
 * - Data comes from context (no prop drilling, no fetch calls)
 * - Metrics computed by useIncidentMetrics (no inline calculations)
 * - UI primitives from shared/ui (no inline styling decisions)
 * - Each section is small and focused
 */
import { useIncidentsContext }    from '../context/IncidentsContext';
import { useIncidentMetrics }     from '../hooks/useIncidentMetrics';
import { SOCKET_STATUS }          from '../hooks/useIncidentSocket';
import { IncidentTable }          from '../components/IncidentTable';
import { IncidentTimeline }       from '../components/IncidentTimeline';
import { ServiceHeatmap }         from '../components/ServiceHeatmap';
import { SeverityDonut }          from '../components/charts/SeverityDonut';
import { IncidentsBarChart }      from '../components/charts/IncidentsBarChart';
import { Panel, StatCard, SectionHeader } from '../../../shared/ui';
import {
  StatCardSkeleton,
  TableSkeleton,
  ChartSkeleton,
  TimelineSkeleton,
} from '../../../shared/components';

// ─── Page-level header ─────────────────────────────────────────────────────────

const SOCKET_UI = {
  [SOCKET_STATUS.CONNECTED]:   { dot: 'bg-green-500',  ping: 'bg-green-400',  label: 'WS live'        },
  [SOCKET_STATUS.CONNECTING]:  { dot: 'bg-yellow-400', ping: 'bg-yellow-300', label: 'WS connecting…'  },
  [SOCKET_STATUS.DISCONNECTED]:{ dot: 'bg-red-500',    ping: 'bg-red-400',    label: 'WS disconnected' },
};

function SocketIndicator({ status }) {
  const { dot, ping, label } = SOCKET_UI[status] ?? SOCKET_UI[SOCKET_STATUS.CONNECTING];
  return (
    <span className="flex items-center gap-1.5" title={label}>
      <span className="relative flex h-2 w-2">
        {status !== SOCKET_STATUS.DISCONNECTED && (
          <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${ping} opacity-75`} />
        )}
        <span className={`relative inline-flex h-2 w-2 rounded-full ${dot}`} />
      </span>
      <span className="text-[10px] text-slate-500">{label}</span>
    </span>
  );
}

function PageHeader({ loading, lastRefreshed, critical, socketStatus, onRefresh }) {
  return (
    <div className="flex items-center justify-between mb-8">
      <div>
        <h1 className="text-xl font-bold tracking-tight text-slate-100">Incidents</h1>
        <div className="flex items-center gap-3 mt-1">
          <SocketIndicator status={socketStatus} />
          {lastRefreshed && (
            <span className="text-[10px] text-slate-600">
              REST · {lastRefreshed.toLocaleTimeString()}
            </span>
          )}
        </div>
      </div>
      <div className="flex items-center gap-3">
        {critical > 0 && (
          <span className="rounded-full bg-red-600 px-3 py-0.5 text-xs font-bold text-white animate-pulse">
            {critical} CRITICAL
          </span>
        )}
        <button
          onClick={onRefresh}
          disabled={loading}
          className="rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-300 hover:bg-slate-700 active:scale-95 transition disabled:opacity-40"
        >
          {loading ? '…' : '↺ Refresh'}
        </button>
      </div>
    </div>
  );
}

function ErrorBanner({ error }) {
  return (
    <div className="flex items-start gap-3 rounded-lg border border-red-800 bg-red-950/40 px-4 py-3 text-sm text-red-300 mb-6">
      <span className="text-red-400 font-bold shrink-0">✕</span>
      <div>
        <p className="font-semibold text-red-200">Backend unreachable</p>
        <p className="text-xs mt-0.5 text-red-400">{error}</p>
      </div>
    </div>
  );
}

// ─── Sections ─────────────────────────────────────────────────────────────────

function CounterSection({ metrics, loading }) {
  const cards = [
    { label: 'Total',         value: metrics.total,         accent: 'slate'  },
    { label: 'Open',          value: metrics.open,          accent: 'blue'   },
    { label: 'Investigating', value: metrics.investigating,  accent: 'yellow' },
    { label: 'Resolved',      value: metrics.resolved,      accent: 'green'  },
    { label: 'High',          value: metrics.high,          accent: 'orange' },
    { label: 'Critical',      value: metrics.critical,      accent: 'red',
      sub: metrics.critical > 0 ? 'needs attention' : 'all clear' },
  ];

  return (
    <section>
      <SectionHeader title="Incident Counters" />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {loading && !metrics.total
          ? Array.from({ length: 6 }).map((_, i) => <StatCardSkeleton key={i} />)
          : cards.map(c => <StatCard key={c.label} {...c} />)
        }
      </div>
    </section>
  );
}

function ChartsSection({ metrics, loading }) {
  return (
    <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <Panel>
        <SectionHeader title="Severity Distribution" subtitle="all incidents" />
        {loading && !metrics.total
          ? <ChartSkeleton height={220} />
          : <SeverityDonut data={metrics.severityData} />
        }
        {metrics.mttr && (
          <p className="mt-3 text-center text-[11px] text-slate-500">
            Avg resolution: <span className="font-semibold text-slate-300">{metrics.mttr}</span>
          </p>
        )}
      </Panel>

      <Panel className="lg:col-span-2">
        <SectionHeader title="Incidents Over Time" subtitle="last 24 hours" />
        {loading && !metrics.total
          ? <ChartSkeleton height={220} />
          : <IncidentsBarChart data={metrics.hourBuckets} />
        }
      </Panel>
    </section>
  );
}

function HeatmapSection({ incidents, loading }) {
  return (
    <section>
      <Panel>
        <SectionHeader title="Service Heatmap" subtitle="incidents per service · last 12 hours" />
        {loading && !incidents.length
          ? <ChartSkeleton height={120} />
          : <ServiceHeatmap incidents={incidents} />
        }
      </Panel>
    </section>
  );
}

function TimelineAndTableSection({ incidents, metrics, loading }) {
  return (
    <section className="grid grid-cols-1 gap-6 lg:grid-cols-5">
      <Panel className="lg:col-span-2">
        <SectionHeader title="Incident Timeline" subtitle="newest first · top 20" />
        <div className="max-h-[520px] overflow-y-auto pr-1">
          {loading && !incidents.length
            ? <TimelineSkeleton />
            : <IncidentTimeline incidents={incidents} />
          }
        </div>
      </Panel>

      <Panel className="lg:col-span-3">
        <SectionHeader title="All Incidents" subtitle={`${metrics.total} total · newest first`} />
        {loading && !incidents.length
          ? <TableSkeleton />
          : <IncidentTable incidents={incidents} />
        }
      </Panel>
    </section>
  );
}

// ─── Page root ────────────────────────────────────────────────────────────────

export function IncidentsPage() {
  const { incidents, loading, error, refresh, lastRefreshed, socketStatus } = useIncidentsContext();
  const metrics = useIncidentMetrics(incidents);

  return (
    <div className="p-6 space-y-8">
      <PageHeader
        loading={loading}
        lastRefreshed={lastRefreshed}
        critical={metrics.critical}
        socketStatus={socketStatus}
        onRefresh={refresh}
      />

      {error && <ErrorBanner error={error} />}

      <CounterSection    metrics={metrics}  loading={loading} />
      <ChartsSection     metrics={metrics}  loading={loading} />
      <HeatmapSection    incidents={incidents} loading={loading} />
      <TimelineAndTableSection incidents={incidents} metrics={metrics} loading={loading} />
    </div>
  );
}
