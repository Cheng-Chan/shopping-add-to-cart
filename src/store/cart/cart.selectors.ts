import type { CartState } from "../../type/cart/cart.types"

export const selectCartItems = (state: CartState) =>
    state.cart

export const selectCartCount = (state: CartState) =>
    state.cart.reduce(
        (sum, item) => sum + item.quantity,
        0
    )

export const selectCartTotal = (state: CartState) =>
    state.cart.reduce(
        (sum, item) =>
            sum + item.price * item.quantity,
            0
    )