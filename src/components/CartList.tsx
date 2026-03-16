import { Minus, Plus, Trash2 } from "lucide-react"

import { Button } from "./ui/button"
import { Badge } from "./ui/badge"

import { useCartStore } from "../store/cart/cart.store"
import { selectCartItems } from "../store/cart/cart.selectors"

const CartList = () => {

    const selectedCartItems = useCartStore(selectCartItems)
    const dispatch = useCartStore(
        (state) => state.dispatch
    )

    const incrementQuantityHandler = (id: number) => {
        dispatch({
            type: "INCREASE_QTY",
            payload: id,
        })
    }

    const decrementQuantityHandler = (id: number, quantity:number) => {
        if (quantity > 1) {
            dispatch({
                type: "DECREASE_QTY",
                payload: id,
            })
        } else {
            removeItemHandler(id)
        }
    }

    const removeItemHandler = (id: number) => {
        dispatch({
            type: "REMOVE_ITEM",
            payload: id,
        })
    }

    return (
        <div className="space-y-6 lg:col-span-2">
            {
                selectedCartItems.map((cartItem) => {
                    return (
                        <div 
                            className="flex items-center justify-between border-b pb-6"
                            key={cartItem.id}
                        >
                            <div className="flex gap-4">
                                <img
                                    src={cartItem.img}
                                className="h-16 w-16 rounded-md object-cover"
                                />
                                <div>
                                    <h3 className="font-semibold">{cartItem.name}</h3>
                                    <Badge variant="secondary">{cartItem.type}</Badge>

                                    <div className="mt-3 flex items-center gap-2">
                                        <Button 
                                            size="icon" variant="outline"
                                            onClick={() => decrementQuantityHandler(cartItem.id, cartItem.quantity)}
                                        >
                                            <Minus className="h-4 w-4" />
                                        </Button>

                                        <span className="w-6 text-center">{cartItem.quantity}</span>

                                        <Button 
                                            size="icon" variant="outline"
                                            onClick={() => incrementQuantityHandler(cartItem.id)}
                                        >
                                            <Plus className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>
                            </div>
                            <div 
                                className="flex flex-col items-end gap-2"
                                onClick={() => removeItemHandler(cartItem.id)}
                            >
                                <Trash2 
                                    className="h-4 w-4 cursor-pointer text-muted-foreground hover:text-red-500" 
                                />
                                <div className="text-right">
                                    <p className="font-semibold">
                                        ${cartItem.price * cartItem.quantity}
                                    </p>
                                </div>
                                </div>
                        </div>
                    )
                })
            }
        </div>
    )
}

export default CartList