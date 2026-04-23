export type OrderType = "dine-in" | "take-away";

export type Addon = {
	id: string;
	name: string;
	price: number;
};

export interface IMenu {
	menuItemId: number;
	screenMenuItemId: number;
	name: string;
	menuCategoryId: number;
	groupCode: string;
	details?: string;
	thumbnailImage?: string;
	galleryImage?: string;
	prices: Array<{
		_id: string;
		menuItemPortionId: number;
		menuItemId: number;
		id: number;
		name: string;
		price: number;
		prices: {
			default: number;
		};
	}>;
}
