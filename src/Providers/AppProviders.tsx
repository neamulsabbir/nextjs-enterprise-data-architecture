"use client";

import { type ReactNode } from "react";
import { ReactQueryProvider } from "@/src/lib/query/query-provider";
import { NextAuthAppProvider } from "./NextAuthAppProvider";
import { CartProvider } from "./CartProvider";

/**
 * Provider order: auth session → server-state cache (TanStack) → app shell (cart).
 * All three are **client** components. The root `layout` stays a Server Component.
 */
export function AppProviders({ children }: { children: ReactNode }) {
	return (
		<NextAuthAppProvider>
			<ReactQueryProvider>
				<CartProvider>{children}</CartProvider>
			</ReactQueryProvider>
		</NextAuthAppProvider>
	);
}
