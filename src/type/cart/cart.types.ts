export type CartItem = {
    id: number,
    img: string,
    name: string,
    type: string,
    price: number,
    quantity: number
}

export type CartState = {
    cart: CartItem[]
}