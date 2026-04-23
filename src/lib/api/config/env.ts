/**
 * Public env (NEXT_PUBLIC_*) is required for client-side axios: these URLs
 * are baked into the browser bundle. For secrets, never use NEXT_PUBLIC_*.
 *
 * Transpire TMS: auth / fleet / order — each path is its own `baseURL` (no
 * duplicate “setup” logic; same interceptors on all three).
 */

export const publicEnv = {
	authServiceBaseUrl: process.env.NEXT_PUBLIC_AUTH_SERVICE_URL ?? "",
	fleetServiceBaseUrl: process.env.NEXT_PUBLIC_FLEET_SERVICE_URL ?? "",
	orderServiceBaseUrl: process.env.NEXT_PUBLIC_ORDER_SERVICE_URL ?? "",
} as const;

export type ApiServiceName = "auth" | "fleet" | "order";
