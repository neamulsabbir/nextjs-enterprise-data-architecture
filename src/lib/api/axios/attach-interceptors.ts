import type { AxiosError, InternalAxiosRequestConfig, AxiosResponse } from "axios";
import type { AxiosInstance } from "axios";
import { getSession } from "next-auth/react";
import { authTokenBridge } from "./auth-token-bridge";
import { toHttpServiceError, HttpServiceError } from "./http-error";
import type { createRefreshCoordinator } from "./refresh-token-coordinator";

type RefreshFn = ReturnType<typeof createRefreshCoordinator>;

const RETRY_KEY = "__authRetry" as const;

/**
 * Binds per-instance interceptors so each service (auth/fleet/order) is isolated
 * but still shares the same policy (token, errors, 401+retry).
 */
export function attachClientInterceptors(
	instanceName: "auth" | "fleet" | "order",
	client: AxiosInstance,
	refresh: RefreshFn
) {
	// Request: inject bearer from NextAuth session (never from prop-drilling in UI).
	client.interceptors.request.use(
		async (config: InternalAxiosRequestConfig) => {
			const override = authTokenBridge.getOverride();
			const session = await getSession();
			const access = override ?? session?.accessToken;
			if (access) {
				config.headers = config.headers ?? {};
				config.headers.Authorization = `Bearer ${access}`;
			}
			(config.headers as Record<string, string>)["X-Client-Service"] = instanceName;
			return config;
		},
		(error) => Promise.reject(error)
	);

	// Response: central error mapping; optional 401 once + refresh + retry
	client.interceptors.response.use(
		(r: AxiosResponse) => r,
		async (error: AxiosError) => {
			const res = error.response;
			const original = error.config as
				| (InternalAxiosRequestConfig & { [RETRY_KEY]?: boolean })
				| undefined;
			// Do not call refresh for the auth service's own token endpoint (if any) to avoid loops.
			if (res?.status === 401 && original && !original[RETRY_KEY] && instanceName !== "auth") {
				original[RETRY_KEY] = true;
				try {
					const newToken = await refresh();
					if (newToken) {
						original.headers = original.headers ?? {};
						original.headers.Authorization = `Bearer ${newToken}`;
					}
					return client.request(original);
				} catch {
					// fall through to mapping below
				}
			}
			if (error instanceof HttpServiceError) {
				return Promise.reject(error);
			}
			return Promise.reject(toHttpServiceError(error, "Request failed"));
		}
	);
}
