import { Badge } from "./ui/badge"
import { Button } from "./ui/button"
import {
    Card,
    CardAction,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "./ui/card"

import type { Proudct } from "../type/product/product.types"

import { useCartStore } from "../store/cart/cart.store"

type ProductListProps = {
    product: Proudct
}

const ProductList = ({ product }: ProductListProps) => {

    const dispatch = useCartStore(
        (state) => state.dispatch
    )

    const addToCartHandler = () => {
        dispatch({
            type: "ADD_ITEM",
            payload: product,
        })
    }

    return (
        <Card className="relative mx-auto w-full max-w-sm pt-0 h-165">
            <div className="absolute inset-0 z-30 h-124 aspect-video bg-black/35" />
            <img
                src= {product.img}
                alt={product.name}
                className="relative z-20 aspect-video w-full h-125 object-cover brightness-60 grayscale dark:brightness-40"
            />
            <CardHeader>
                <CardAction>
                    <Badge variant="secondary">$ {product.price}</Badge>
                </CardAction>
                <CardTitle>{product.name}</CardTitle>
                <CardDescription>
                    <Badge variant="secondary">{product.type}</Badge>
                </CardDescription>
            </CardHeader>
            <CardFooter>
                <Button 
                    className="w-full cursor-pointer"
                    onClick={addToCartHandler}
                >
                    Add to Cart
                </Button>
            </CardFooter>
        </Card>
    )
}

export default ProductList