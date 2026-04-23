import axios, { type AxiosInstance } from "axios";
import type { ApiServiceName } from "../config/env";

/**
 * Each backend gets its own axios instance. That isolates baseURL, headers,
 * and (if you ever need) different TLS / timeouts / interceptors.
 */
type CreateClientParams = {
	service: ApiServiceName;
	baseURL: string;
	/** Shorter timeouts for "fast" services; file uploads can override per call. */
	timeoutMs?: number;
	defaultHeaders?: Record<string, string>;
};

/**
 * Returns a *bare* axios instance; interceptors are attached in `../clients`
 * so the factory stays transport-only (SOLID, easy to test).
 */
export function createApiClient({
	service,
	baseURL,
	timeoutMs = 30_000,
	defaultHeaders = {},
}: CreateClientParams): AxiosInstance {
	return axios.create({
		baseURL,
		timeout: timeoutMs,
		headers: {
			Accept: "application/json",
			"X-API-Service": service,
			...defaultHeaders,
		},
		// `withCredentials` if you use cross-site cookies; keep off for bearer-only.
	});
}
