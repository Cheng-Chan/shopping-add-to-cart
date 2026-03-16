import type { CartState } from "../../type/cart/cart.types";
import type { CartAction } from "./cart.actions";

export const cartReducer = (state: CartState, action: CartAction): CartState => {
    
    switch (action.type) {
        case "ADD_ITEM": {

            const exist = state.cart.find(
                (cartElement) => cartElement.id === action.payload.id
            )

            if (exist) {
                return {
                    cart: state.cart.map((existCartItem) =>
                        existCartItem.id === action.payload.id
                            ? { ...existCartItem, quantity: existCartItem.quantity + 1 }
                        : existCartItem
                    ),
                }
            }

            return {
                cart: [
                    ...state.cart,
                    { ...action.payload, quantity: 1 },
                ],
            }
        }

        case "REMOVE_ITEM":

            return {
                cart: state.cart.filter(
                    (cartElement) => cartElement.id !== action.payload
                ),
            }

        case "INCREASE_QTY":

            return {
                cart: state.cart.map((cartElement) =>
                    cartElement.id === action.payload
                        ? { ...cartElement, quantity: cartElement.quantity + 1 }
                        : cartElement
                ),
            }

        case "DECREASE_QTY":

            return {
                cart: state.cart.map((cartElement) =>
                    cartElement.id === action.payload
                        ? { ...cartElement, quantity: cartElement.quantity - 1 }
                        : cartElement
                ),
            }

        default:
            return state
    }
}