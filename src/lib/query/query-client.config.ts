import { QueryClient, type DefaultOptions } from "@tanstack/react-query";

const defaults: DefaultOptions = {
	queries: {
		// Fresh enough for KDS/ops screens, without hammering the API on tab refocus.
		staleTime: 60_000,
		// Rely on the axios layer to surface 401/429 with meaningful errors.
		retry: 1,
		refetchOnWindowFocus: true,
	},
	mutations: {
		retry: 0,
	},
};

/**
 * A single factory for tests + browser providers. Keep defaults centralized.
 */
export function createQueryClient() {
	return new QueryClient({ defaultOptions: defaults });
}
