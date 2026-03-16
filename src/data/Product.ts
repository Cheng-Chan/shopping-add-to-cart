import type { Proudct } from "../type/product/product.types";
import Edge from "../assets/images/Edge.png"
import Horizon from "../assets/images/Horizon.png"
import OldFashioned from "../assets/images/OldFashioned.png"
import Void from "../assets/images/Void.png"

export const Products: Proudct[] = [
    {
        id: 1,
        img: OldFashioned,
        name: "MOONDROP Old Fashioned 40mm On-Ear Headphone",
        type: "Cable Plug",
        price: 24.99
    },
    {
        id: 2,
        img: Edge,
        name:"MOONDROP / Edge High-Fidelity Portable Wireless ANC Headphone",
        type: "Bluetooh",
        price: 89.99
    },
    {
        id: 3,
        img: Void,
        name: "VOID open-back monitor headphone high-performance dynamic driver",
        type: "Cable Plug",
        price: 199.99
    },
    {
        id: 4,
        img: Horizon,
        name: "Horizon Professional 50mm Dynamic Driver Over-ear Headphone",
        type: "Cable Plug",
        price: 199.99
    }
]