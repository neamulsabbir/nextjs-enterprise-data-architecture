import {
	useMutation,
	type QueryKey,
	type UseMutationOptions,
	type UseMutationResult,
	type QueryClient,
	type MutationFunctionContext,
} from "@tanstack/react-query";

type Method = "put" | "patch";

export type UpdatePayload<TId, TBody> = {
	id: TId;
	body: TBody;
	method: Method;
};

type UpdateArgs<TData, TId, TBody, TContext> = {
	/** e.g. HTTP PUT to replace vs PATCH to merge. */
	mutationFn: (payload: UpdatePayload<TId, TBody>) => Promise<TData>;
	invalidateOnSuccess?: (variables: UpdatePayload<TId, TBody>) => readonly QueryKey[] | void;
	client: QueryClient;
} & Omit<UseMutationOptions<TData, Error, UpdatePayload<TId, TBody>, TContext>, "mutationFn">;

/**
 * PUT and PATCH: the caller’s `mutationFn` switches on `payload.method`. One hook keeps
 * invalidation, optimistic, and error reporting identical for both HTTP verbs.
 */
export function useUpdate<TData, TId extends string, TBody, TContext = void>(
	args: UpdateArgs<TData, TId, TBody, TContext>
): UseMutationResult<TData, Error, UpdatePayload<TId, TBody>, TContext> {
	const { mutationFn, invalidateOnSuccess, client, onSuccess, ...options } = args;
	return useMutation<TData, Error, UpdatePayload<TId, TBody>, TContext>({
		...options,
		mutationFn,
		onSuccess: (data, variables, onMutateResult, context: MutationFunctionContext) => {
			const keys = invalidateOnSuccess?.(variables);
			if (keys) {
				for (const k of keys) {
					void client.invalidateQueries({ queryKey: k });
				}
			}
			onSuccess?.(data, variables, onMutateResult, context);
		},
	});
}
