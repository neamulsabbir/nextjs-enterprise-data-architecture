import "next-auth";
import { DefaultSession } from "next-auth";

/**
 * Type augmentation: NextAuth's default Session / JWT are minimal.
 * We declare tokens here so the rest of the app (and axios interceptors)
 * can rely on a single, typed source of auth state from `useSession` / `getSession`.
 */
declare module "next-auth" {
	interface Session extends DefaultSession {
		accessToken?: string;
		refreshToken?: string;
		/** Set when a refresh failed or session is invalid; UI can use this to re-auth. */
		error?: string;
	}
}

declare module "next-auth/jwt" {
	interface JWT {
		accessToken?: string;
		refreshToken?: string;
		accessTokenExpires?: number;
		error?: string;
	}
}
