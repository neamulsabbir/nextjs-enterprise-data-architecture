import {
	useQuery,
	type QueryKey,
	type UseQueryOptions,
	type UseQueryResult,
} from "@tanstack/react-query";

/**
 * `id` must participate in the `queryKey` (caller’s responsibility) so the cache is unique
 * per entity. The hook disables itself when `id` is nullish.
 */
export function useGetById<TData, TId extends string = string, TSelected = TData>(args: {
	id: TId | null | undefined;
	queryKey: QueryKey;
	queryFn: (id: TId) => Promise<TData>;
	options?: Omit<UseQueryOptions<TData, Error, TSelected, QueryKey>, "queryKey" | "queryFn" | "enabled">;
}): UseQueryResult<TSelected, Error> {
	const { id, queryKey, queryFn, options } = args;
	const { enabled: enabledOption, ...rest } = (options ?? {}) as Omit<
		UseQueryOptions<TData, Error, TSelected, QueryKey>,
		"queryKey" | "queryFn" | "enabled"
	> & { enabled?: boolean };
	return useQuery<TData, Error, TSelected, QueryKey>({
		...rest,
		queryKey,
		queryFn: () => {
			return queryFn(id as TId);
		},
		enabled: Boolean(id) && (enabledOption !== false),
	});
}
