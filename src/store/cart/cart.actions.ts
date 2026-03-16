import type { CartItem } from "../../type/cart/cart.types";

export type CartAction =
    | { type: "ADD_ITEM"; payload: Omit<CartItem, "quantity"> }
    | { type: "REMOVE_ITEM"; payload: number }
    | { type: "INCREASE_QTY"; payload: number }
    | { type: "DECREASE_QTY"; payload: number }