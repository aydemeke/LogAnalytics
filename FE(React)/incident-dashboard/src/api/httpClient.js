/**
 * Centralized axios instance.
 *
 * Why a singleton instead of raw axios in each service:
 * - One place to set base URL, timeout, auth headers, and interceptors.
 * - The response interceptor unwraps `res.data` so services receive data
 *   directly — no `.then(r => r.data)` scattered everywhere.
 * - Error interceptor is the right place to add token refresh or logout
 *   logic when authentication is added later.
 */
import axios from 'axios';

const httpClient = axios.create({
  baseURL: '/api',
  timeout: 15_000,
  headers: { 'Content-Type': 'application/json' },
});

// Unwrap response data globally
httpClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message =
      error.response?.data?.message ??
      error.message ??
      'An unexpected error occurred';
    return Promise.reject(new Error(message));
  },
);

export default httpClient;
