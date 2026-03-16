import { CreditCard } from "lucide-react"
import { 
    Card,
    CardHeader,
    CardTitle,
    CardContent,
} from "./ui/card"
import { Button } from "./ui/button"
import { Separator } from "./ui/separator"

import { selectCartTotal, selectCartItems } from "../store/cart/cart.selectors"
import { useCartStore } from "../store/cart/cart.store"

const CartSummary = () => {

    const totalAmount = useCartStore(selectCartTotal)
    const cartItems = useCartStore(selectCartItems)

    return (
        <Card>
            <CardHeader>
                <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex justify-between text-sm">
                    <span>Total Item</span>
                    <span>{cartItems.length}</span>
                </div>
                <div className="flex justify-between text-sm">
                    <span>Shipping</span>
                    <span>Free</span>
                </div>
                <Separator />
                <div className="flex justify-between font-semibold">
                    <span>Total</span>
                    <span>$ {totalAmount}</span>
                </div>
                <p className="text-xs text-muted-foreground">
                    Free shipping on orders over $200
                </p>
                <Button className="w-full gap-2">
                    <CreditCard className="h-4 w-4" />
                    Checkout
                </Button>
            </CardContent>
        </Card>
    )
}

export default CartSummary