import { useNavigate } from "react-router"
import { ShoppingCart } from "lucide-react"

import { useCartStore } from "../store/cart/cart.store";
import { selectCartCount } from "../store/cart/cart.selectors";

const Header = () => {

    const navigate = useNavigate();
    const cartCount = useCartStore(selectCartCount)

    return (
        <header className="mx-auto my-2 flex items-center h-22 justify-between px-2 xl:w-5/6">
            <h1 className="xlg:text-3xl font-bold sm:text-xl lg:text-2xl">Zustand Store</h1>
            <div className="relative inline-block">
                {cartCount > 0 && (
                    <span className="flex items-center justify-center absolute w-5 ml-2 h-5 p-1 text-xs rounded-full -top-2 -right-2 bg-foreground text-white">
                        {cartCount}
                    </span>
                )}
                <div 
                    className="border size-9 rounded-md p-2 cursor-pointer text-3xl transition-colors hover:bg-accent xl:text-4xl bg-background"
                    onClick={() => navigate("/cart")}
                >
                    <ShoppingCart className="w-5 h-5"/>
                </div>
            </div>
        </header>
    )
}

export default Header