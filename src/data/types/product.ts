export type Product = {
	id: string;
	name: string;
	sku: string;
	priceCents: number;
};

export type CreateProductBody = {
	name: string;
	sku: string;
	priceCents: number;
};

export type UpdateProductBody = Partial<CreateProductBody>;
