import type { AxiosInstance } from "axios";
import { getSession, signOut } from "next-auth/react";
import { toHttpServiceError, HttpServiceError } from "./http-error";
import { authTokenBridge } from "./auth-token-bridge";

let inFlight: Promise<string | null> | null = null;

/**
 * Single-flight: concurrent 401s must share the same refresh attempt.
 * Replace the mock with `authClient.post('/token/refresh', { refreshToken })`
 * and wire the returned access token to your real session / cookies.
 */
export function createRefreshCoordinator(_authClient: AxiosInstance) {
	async function performRefresh(): Promise<string | null> {
		const session = await getSession();
		const refresh = session?.refreshToken;
		if (!refresh) {
			return null;
		}
		// Mock delay + fake token. Production: exchange refresh for access + new refresh.
		await new Promise((r) => setTimeout(r, 80));
		const newAccess = `refreshed-access-${Date.now()}`;
		authTokenBridge.setOverride(newAccess);
		return newAccess;
	}

	return function refreshAccessToken(): Promise<string | null> {
		if (!inFlight) {
			inFlight = (async () => {
				try {
					return await performRefresh();
				} catch (e) {
					authTokenBridge.setOverride(null);
					await signOut({ redirect: false });
					const mapped = toHttpServiceError(e, "Session expired. Please sign in again.");
					throw new HttpServiceError(mapped.message, { ...mapped.options, status: 401 });
				} finally {
					inFlight = null;
				}
			})();
		}
		return inFlight;
	};
}
