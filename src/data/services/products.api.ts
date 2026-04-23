import { apiClients } from "@/src/lib/api/clients";
import type { ListResult } from "@/src/lib/api/types";
import type { CreateProductBody, Product, UpdateProductBody } from "@/src/data/types/product";

type ListQuery = {
	/** 1-based */
	page: number;
	limit: number;
	/** free-form filters your API may support (category, search, etc.) */
	filters?: Record<string, string | number | boolean | undefined>;
};

/**
 * Pure data functions: no React, no `fetch`, no UI. Organisms and atoms
 * should never import this file—client containers / templates wire hooks
 * to call these services.
 */
export async function listProducts(params: ListQuery): Promise<ListResult<Product>> {
	const { data } = await apiClients.order.get<ListResult<Product>>("/v1/products", {
		// `params` becomes query string. Align keys with your backend.
		params: { page: params.page, limit: params.limit, ...params.filters },
	});
	return data;
}

export async function getProductById(id: string): Promise<Product> {
	const { data } = await apiClients.order.get<Product>(`/v1/products/${encodeURIComponent(id)}`);
	return data;
}

export async function createProduct(body: CreateProductBody): Promise<Product> {
	const { data } = await apiClients.order.post<Product>("/v1/products", body);
	return data;
}

export type UpdateWithMethod = {
	id: string;
	body: UpdateProductBody;
	method: "put" | "patch";
};

export async function updateProductWithMethod({ id, body, method }: UpdateWithMethod): Promise<Product> {
	const url = `/v1/products/${encodeURIComponent(id)}`;
	const { data } =
		method === "put"
			? await apiClients.order.put<Product>(url, body)
			: await apiClients.order.patch<Product>(url, body);
	return data;
}

export async function deleteProduct(id: string): Promise<void> {
	await apiClients.order.delete<void>(`/v1/products/${encodeURIComponent(id)}`);
}
