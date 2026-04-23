import {
	useQuery,
	type QueryKey,
	type UseQueryOptions,
	type UseQueryResult,
} from "@tanstack/react-query";

/**
 * Generic list read: the **caller** provides the full `queryKey` (include filters / pagination
 * in the key) and a `queryFn` that calls the service layer. UI never touches axios or URLs.
 */
export function useGetList<TList, TSelected = TList>(args: {
	queryKey: QueryKey;
	queryFn: () => Promise<TList>;
	options?: Omit<UseQueryOptions<TList, Error, TSelected, QueryKey>, "queryKey" | "queryFn">;
}): UseQueryResult<TSelected, Error> {
	const { queryKey, queryFn, options } = args;
	return useQuery<TList, Error, TSelected, QueryKey>({
		queryKey,
		queryFn,
		...options,
	});
}
