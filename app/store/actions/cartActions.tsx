import { Product, CartItem } from "../types";
export const INIT_CART = "INIT_CART";
export const ADD_TO_CART = "ADD_TO_CART";
export const REMOVE_FROM_CART = "REMOVE_FROM_CART";
export const UPDATE_QUANTITY = "UPDATE_QUANTITY";
export const INCREMENT_QUANTITY = "INCREMENT_QUANTITY";
export const DECREMENT_QUANTITY = "DECREMENT_QUANTITY";
export const CLEAR_CART = "CLEAR_CART";

export interface InitCartAction {
   type: typeof INIT_CART;
   payload: CartItem[];
}

export interface AddToCartAction {
   type: typeof ADD_TO_CART;
   payload: CartItem;
}

export interface RemoveFromCartAction {
   type: typeof REMOVE_FROM_CART;
   payload: number;
}

export interface UpdateQuantityAction {
   type: typeof UPDATE_QUANTITY;
   payload: { id: number; quantity: number };
}

export interface IncrementQuantityAction {
   type: typeof INCREMENT_QUANTITY;
   payload: number;
}

export interface DecrementQuantityAction {
   type: typeof DECREMENT_QUANTITY;
   payload: number;
}

export interface ClearCartAction {
   type: typeof CLEAR_CART;
}

export type CartActionTypes =
   | InitCartAction
   | AddToCartAction
   | RemoveFromCartAction
   | UpdateQuantityAction
   | IncrementQuantityAction
   | DecrementQuantityAction
   | ClearCartAction;

export const initCart = (items: CartItem[]): InitCartAction => ({
   type: INIT_CART,
   payload: items,
});

export const addToCart = (item: CartItem): AddToCartAction => ({
   type: ADD_TO_CART,
   payload: item,
});

export const removeFromCart = (productId: number): RemoveFromCartAction => ({
   type: REMOVE_FROM_CART,
   payload: productId,
});

export const updateQuantity = (
   id: number,
   quantity: number
): UpdateQuantityAction => ({
   type: UPDATE_QUANTITY,
   payload: { id, quantity },
});

export const incrementQuantity = (
   productId: number
): IncrementQuantityAction => ({
   type: INCREMENT_QUANTITY,
   payload: productId,
});

export const decrementQuantity = (
   productId: number
): DecrementQuantityAction => ({
   type: DECREMENT_QUANTITY,
   payload: productId,
});

export const clearCart = (): ClearCartAction => ({
   type: CLEAR_CART,
});
