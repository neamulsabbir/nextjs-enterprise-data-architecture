import {
	useMutation,
	type QueryKey,
	type UseMutationOptions,
	type UseMutationResult,
	type QueryClient,
	type MutationFunctionContext,
} from "@tanstack/react-query";

type DeleteArgs<TData, TId, TContext> = {
	/** `void` is fine if the API returns 204. */
	mutationFn: (id: TId) => Promise<TData>;
	invalidateOnSuccess?: (id: TId) => readonly QueryKey[] | void;
	client: QueryClient;
} & Omit<UseMutationOptions<TData, Error, TId, TContext>, "mutationFn">;

/**
 * Hard delete. Often invalidates a list and removes the `byId` key for the id.
 */
export function useDelete<TData, TId extends string, TContext = void>(
	args: DeleteArgs<TData, TId, TContext>
): UseMutationResult<TData, Error, TId, TContext> {
	const { mutationFn, invalidateOnSuccess, client, onSuccess, ...options } = args;
	return useMutation<TData, Error, TId, TContext>({
		...options,
		mutationFn,
		onSuccess: (data, id, onMutateResult, context: MutationFunctionContext) => {
			const keys = invalidateOnSuccess?.(id);
			if (keys) {
				for (const k of keys) {
					void client.invalidateQueries({ queryKey: k });
				}
			}
			onSuccess?.(data, id, onMutateResult, context);
		},
	});
}
