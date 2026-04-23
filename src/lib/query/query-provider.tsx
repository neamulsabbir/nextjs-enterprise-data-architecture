"use client";

import { useState, type ReactNode } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { createQueryClient } from "./query-client.config";

/**
 * Must be a **client** component. One `QueryClient` per full page navigation
 * in the browser (created once via `useState` initializer) so you never share
 * cache accidentally across different users in SSR scenarios.
 */
export function ReactQueryProvider({ children }: { children: ReactNode }) {
	const [client] = useState(() => createQueryClient());
	return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}
