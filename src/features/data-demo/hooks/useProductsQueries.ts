import { createProduct, listProducts } from "@/src/data/services/products.api";
import type { CreateProductBody, Product } from "@/src/data/types/product";
import type { ListResult } from "@/src/lib/api/types";
import { useCreate, useGetList } from "@/src/lib/query/hooks";
import { appKeys } from "@/src/lib/query/keys";
import { useQueryClient } from "@tanstack/react-query";
import { useMemo } from "react";

const LIST_SEED = {
	page: 1,
	limit: 10,
	filters: {} as Record<string, string | number | boolean | undefined> | undefined,
};

/**
 * **Feature data hooks** sit between the generic `lib/query` hooks and `data/services`.
 * UI containers only compose these, keeping axios URLs/bodies out of view components.
 */
export function useProductsList() {
	const listKey = useMemo(
		() => appKeys.products.list({ page: LIST_SEED.page, limit: LIST_SEED.limit, filters: {} }),
		[],
	);
	return {
		listKey,
		...useGetList({
			queryKey: listKey,
			queryFn: () => listProducts({ page: LIST_SEED.page, limit: LIST_SEED.limit, filters: LIST_SEED.filters }),
		}),
	};
}

type OptimisticContext = { previous: ListResult<Product> | undefined };

export function useCreateProductOptimistic() {
	const queryClient = useQueryClient();
	const listKey = useMemo(
		() => appKeys.products.list({ page: LIST_SEED.page, limit: LIST_SEED.limit, filters: {} }),
		[],
	);
	return useCreate({
		client: queryClient,
		mutationFn: (body: CreateProductBody) => createProduct(body),
		invalidateOnSuccess: () => [listKey],
		onMutate: async (variables) => {
			await queryClient.cancelQueries({ queryKey: listKey });
			const previous = queryClient.getQueryData<ListResult<Product>>(listKey);
			const next: ListResult<Product> = {
				data: [
					...(previous?.data ?? []),
					{
						id: `tmp-${String(variables.sku)}`,
						name: variables.name,
						sku: String(variables.sku),
						priceCents: variables.priceCents,
					},
				],
				meta: previous?.meta ?? { page: 1, limit: 10, total: 0 },
			};
			queryClient.setQueryData<ListResult<Product>>(listKey, next);
			return { previous } as OptimisticContext;
		},
		onError: (_err, _variables, onMutateResult) => {
			const previous = (onMutateResult as OptimisticContext | undefined)?.previous;
			if (previous) {
				queryClient.setQueryData(listKey, previous);
			}
		},
	});
}
