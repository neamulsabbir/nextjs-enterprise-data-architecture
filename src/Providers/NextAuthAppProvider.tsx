"use client";

import { SessionProvider, type SessionProviderProps } from "next-auth/react";
import { type ReactNode } from "react";

/**
 * NextAuth: **client** `SessionProvider` is required for `useSession` on the client.
 * Keep it near the top of the tree, above any TanStack or feature providers that
 * need auth in hooks (the axios interceptors also read `getSession` without this,
 * but UI state should use the same model).
 */
export function NextAuthAppProvider({ children, ...rest }: { children: ReactNode } & SessionProviderProps) {
	return <SessionProvider {...rest}>{children}</SessionProvider>;
}
