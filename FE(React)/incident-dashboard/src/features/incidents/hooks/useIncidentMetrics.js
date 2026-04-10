import { useMemo } from 'react';
import { groupBySeverity, buildHourBuckets, computeMTTR } from '../../../shared/utils/dataUtils';

/**
 * Derives all dashboard metrics from the raw incident list.
 * Wrapped in useMemo so expensive transforms only re-run when
 * incidents actually change — not on every parent render.
 *
 * @param {import('../types/incident').Incident[]} incidents
 */
export function useIncidentMetrics(incidents) {
  return useMemo(() => {
    const bySev    = (s) => incidents.filter(i => i.severity?.toUpperCase() === s).length;
    const byStatus = (s) => incidents.filter(i => i.status?.toUpperCase()   === s).length;

    return {
      total:         incidents.length,
      critical:      bySev('CRITICAL'),
      high:          bySev('HIGH'),
      medium:        bySev('MEDIUM'),
      low:           bySev('LOW'),
      open:          byStatus('OPEN'),
      investigating: byStatus('INVESTIGATING'),
      resolved:      byStatus('RESOLVED'),
      mttr:          computeMTTR(incidents),
      severityData:  groupBySeverity(incidents),
      hourBuckets:   buildHourBuckets(incidents, 24),
    };
  }, [incidents]);
}
