/**
 * Client-side only: a tiny bridge for short-lived "override" access tokens
 * right after a refresh finishes, before NextAuth has pushed the new value
 * through `getSession` everywhere. Remove once your real refresh updates
 * the session in one atomic step (e.g. via `/api/auth/session` or `update()`).
 */
let overrideAccessToken: string | null = null;

export const authTokenBridge = {
	setOverride(token: string | null) {
		overrideAccessToken = token;
	},
	getOverride() {
		return overrideAccessToken;
	},
};
