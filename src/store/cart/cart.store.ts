import { devtools, persist } from "zustand/middleware"
import { create } from "zustand"

import type { CartState } from "../../type/cart/cart.types"
import type { CartAction } from "./cart.actions"
import { cartReducer } from "./cart.reducer"

type CartStore = CartState & {
    dispatch: (action: CartAction) => void
}

const initialState: CartState = {
    cart: [],
}

export const useCartStore = create<CartStore>()(
    devtools(
        persist(
            (set) => ({
                ...initialState,

                dispatch: (action) =>
                    set((state) =>
                        cartReducer(state, action)
                    ),
            }),
            {
                name: "cart-storage",
            }
        ),
        { name: "CartStore" }
    )
)