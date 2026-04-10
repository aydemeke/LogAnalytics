/**
 * Incident API service.
 *
 * This is the ONLY file that knows the incident API routes.
 * Hooks call service methods — never httpClient directly.
 * Swapping the backend URL or switching to GraphQL means
 * changing only this file.
 */
import httpClient from '../../../api/httpClient';

export const incidentService = {
  /** @returns {Promise<import('../types/incident').Incident[]>} */
  getAll: () => httpClient.get('/incidents'),
};
