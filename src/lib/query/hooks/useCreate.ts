import {
	useMutation,
	type QueryKey,
	type UseMutationOptions,
	type UseMutationResult,
	type QueryClient,
	type MutationFunctionContext,
} from "@tanstack/react-query";

type CreateArgs<TData, TBody, TContext> = {
	mutationFn: (body: TBody) => Promise<TData>;
	/** Receives the mutation variables; return keys to invalidate. */
	invalidateOnSuccess?: (variables: TBody) => readonly QueryKey[] | void;
	client: QueryClient;
} & Omit<UseMutationOptions<TData, Error, TBody, TContext>, "mutationFn">;

/**
 * POST. Invalidation and optimistic updates are opt-in: pass `onMutate` from TanStack
 * for optimistic, or `invalidateOnSuccess` to sync lists after create.
 */
export function useCreate<TData, TBody, TContext = void>(
	args: CreateArgs<TData, TBody, TContext>
): UseMutationResult<TData, Error, TBody, TContext> {
	const { mutationFn, invalidateOnSuccess, client, onSuccess, ...options } = args;
	return useMutation<TData, Error, TBody, TContext>({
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
