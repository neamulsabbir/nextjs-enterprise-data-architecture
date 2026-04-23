/**
 * Hierarchical, namespaced query keys. Each feature (products, users, …) nests
 * under `appKeys` so you can `invalidateQueries({ queryKey: appKeys.products.all() })`
 * without hand-copying string literals across files.
 */
export const appKeys = {
	root: () => ["app"] as const,
	products: {
		all: () => ["app", "products"] as const,
		list: (params: Record<string, unknown>) => ["app", "products", "list", params] as const,
		byId: (id: string) => ["app", "products", "detail", id] as const,
	},
} as const;
