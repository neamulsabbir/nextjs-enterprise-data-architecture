import { publicEnv } from "../config/env";
import { createApiClient } from "../axios/api-client-factory";
import { attachClientInterceptors } from "../axios/attach-interceptors";
import { createRefreshCoordinator } from "../axios/refresh-token-coordinator";

/**
 * Eager module-level instances: the app reuses a single long-lived client per service.
 * Tree-shake / lazy loading can split per feature later without changing app code.
 */
/** Long-running fleet calls (e.g. documents); tune per backend SLAs. */
const fleet = createApiClient({ service: "fleet", baseURL: publicEnv.fleetServiceBaseUrl, timeoutMs: 60_000 });
const order = createApiClient({ service: "order", baseURL: publicEnv.orderServiceBaseUrl, timeoutMs: 30_000 });
const auth = createApiClient({ service: "auth", baseURL: publicEnv.authServiceBaseUrl, timeoutMs: 15_000 });

const refresh = createRefreshCoordinator(auth);

// Same interceptors: token, errors, 401+retry. Skip 401-retry on `auth` only to avoid refresh loops.
attachClientInterceptors("fleet", fleet, refresh);
attachClientInterceptors("order", order, refresh);
attachClientInterceptors("auth", auth, refresh);

export const apiClients = { auth, fleet, order } as const;

export type ApiClientName = keyof typeof apiClients;
