"use client";

import { createContext, useContext, useState } from "react";
import { CartItem } from "../types/cart";

type CartCountType = {
	cart: CartItem[];
	setCart: (value: CartItem[]) => void;
};

const CartCountContext = createContext<CartCountType | undefined>(undefined);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
	const [cart, setCartItem] = useState<CartItem[]>([]);

	const setCart = (value: CartItem[]) => {
		setCartItem(value);
	};

	return <CartCountContext.Provider value={{ cart, setCart }}>{children}</CartCountContext.Provider>;
};

export const useCartContext = () => {
	const context = useContext(CartCountContext);
	if (!context) {
		throw new Error("useNumber must be used within NumberProvider");
	}
	return context;
};
