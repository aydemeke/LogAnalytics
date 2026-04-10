/**
 * Domain-level data transforms for observability data.
 * All functions are pure — given same input, same output.
 */

// ─── Service extraction ────────────────────────────────────────────────────────
export function extractService(incident) {
  const title = incident.title ?? '';
  const colonPart = title.match(/^([A-Za-z][A-Za-z0-9]{0,18}?)\s*[:|\-]/);
  if (colonPart) return colonPart[1].trim();
  return title.trim().split(/\s+/)[0] || 'Unknown';
}

// ─── Severity grouping ─────────────────────────────────────────────────────────
export const SEVERITY_LEVELS = ['CRITICAL', 'HIGH', 'MEDIUM', 'LOW'];

export function groupBySeverity(incidents) {
  const counts = Object.fromEntries(SEVERITY_LEVELS.map(s => [s, 0]));
  for (const inc of incidents) {
    const sev = inc.severity?.toUpperCase() ?? 'LOW';
    if (sev in counts) counts[sev]++;
  }
  return SEVERITY_LEVELS.map(name => ({ name, value: counts[name] }));
}

// ─── Time-series bucketing ────────────────────────────────────────────────────
export function buildHourBuckets(incidents, hours = 24) {
  const now = Date.now();
  return Array.from({ length: hours }, (_, i) => {
    const h = hours - 1 - i;
    const start = now - (h + 1) * 3_600_000;
    const end   = now - h       * 3_600_000;
    const label = new Date(end).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const items = incidents.filter(inc => {
      const t = inc.createdAt ? new Date(inc.createdAt).getTime() : 0;
      return t >= start && t < end;
    });
    return { label, count: items.length, hasCritical: items.some(i => i.severity?.toUpperCase() === 'CRITICAL') };
  });
}

// ─── Heatmap (service × time) ─────────────────────────────────────────────────
function topSeverity(incs) {
  for (const s of SEVERITY_LEVELS) {
    if (incs.some(i => i.severity?.toUpperCase() === s)) return s;
  }
  return null;
}

export function buildHeatmap(incidents, hours = 12) {
  const now = Date.now();
  const timeBuckets = Array.from({ length: hours }, (_, i) => {
    const h = hours - 1 - i;
    return {
      start: now - (h + 1) * 3_600_000,
      end:   now - h       * 3_600_000,
      label: new Date(now - h * 3_600_000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  });

  const serviceMap = new Map();
  for (const inc of incidents) {
    const svc = extractService(inc);
    if (!serviceMap.has(svc)) serviceMap.set(svc, []);
    serviceMap.get(svc).push(inc);
  }

  const rows = [...serviceMap.entries()].map(([service, incs]) => ({
    service,
    cells: timeBuckets.map(b => {
      const cell = incs.filter(i => {
        const t = i.createdAt ? new Date(i.createdAt).getTime() : 0;
        return t >= b.start && t < b.end;
      });
      return { count: cell.length, maxSeverity: topSeverity(cell) };
    }),
  }));

  return { rows, timeBuckets };
}

// ─── MTTR ─────────────────────────────────────────────────────────────────────
export function computeMTTR(incidents) {
  const resolved = incidents.filter(
    i => i.status?.toUpperCase() === 'RESOLVED' && i.createdAt && i.updatedAt,
  );
  if (!resolved.length) return null;
  const avgMs = resolved.reduce((s, i) =>
    s + (new Date(i.updatedAt) - new Date(i.createdAt)), 0) / resolved.length;
  const mins = Math.round(avgMs / 60_000);
  return mins < 60 ? `${mins}m` : `${Math.round(mins / 60)}h`;
}
