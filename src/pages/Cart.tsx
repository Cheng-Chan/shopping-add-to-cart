import { useNavigate } from "react-router"

import CartList from "../components/CartList"
import CartSummary from "../components/CartSummary"
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbSeparator,
} from "../components/ui/breadcrumb"
import { Button } from "../components/ui/button"

import { useCartStore } from "../store/cart/cart.store"
import { selectCartItems } from "../store/cart/cart.selectors"

const Cart = () => {

    const hasItems = useCartStore(selectCartItems).length > 0

    const navigate = useNavigate()

    return (
        hasItems ? ( 
            <div className="px-4 gap-5 w-full mx-auto my-12 xl:w-10/12">
                <div className="space-y-4">
                    <Breadcrumb>
                        <BreadcrumbList>
                            <BreadcrumbItem>
                                <BreadcrumbLink onClick={() => navigate("/")} className="hover:cursor-pointer">Home</BreadcrumbLink>
                            </BreadcrumbItem>
                            <BreadcrumbSeparator />
                            <BreadcrumbItem>
                                <BreadcrumbLink>Cart</BreadcrumbLink>
                            </BreadcrumbItem>
                        </BreadcrumbList>
                    </Breadcrumb>
                </div>
                <div className="grid grid-cols-1 gap-6 p-6 lg:grid-cols-3">
                    <CartList />
                    <CartSummary />
                </div>
            </div>
        ) : 
        (
            <div className="flex flex-col items-center px-4 gap-5 w-full mx-auto my-12 xl:w-10/12">
                <h1 className="text-3xl sm:text-xl lg:text-2xl font-bold">Cart is empty</h1>
                <Button 
                    className="w-50 cursor-pointer"
                    onClick={() => navigate("/")}
                >
                    Back to Home
                </Button>
            </div>
        )
    )
}

export default Cart