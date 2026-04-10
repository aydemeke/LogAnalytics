/**
 * Incident domain types (JSDoc — no TypeScript dependency).
 *
 * These document the API contract so editors provide autocomplete
 * and so teammates know exactly what shape to expect.
 *
 * @typedef {'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW'} Severity
 * @typedef {'OPEN' | 'INVESTIGATING' | 'RESOLVED'} IncidentStatus
 *
 * @typedef {Object} Incident
 * @property {number}         id
 * @property {string}         title
 * @property {string}         description
 * @property {Severity}       severity
 * @property {IncidentStatus} status
 * @property {string}         fingerprint
 * @property {string}         createdAt   ISO-8601
 * @property {string}         updatedAt   ISO-8601
 */

/** @type {readonly Severity[]} */
export const SEVERITIES = ['CRITICAL', 'HIGH', 'MEDIUM', 'LOW'];

/** @type {readonly IncidentStatus[]} */
export const STATUSES = ['OPEN', 'INVESTIGATING', 'RESOLVED'];
