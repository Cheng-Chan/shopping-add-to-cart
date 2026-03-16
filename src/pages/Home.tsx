import ProductList from "../components/ProductList"
import { Products } from "../data/Product"

const Home = () => {
    return (
        <div className="flex flex-wrap items-center justify-between px-4 gap-5 w-full mx-auto my-24 xl:w-10/12">
            {Products.map((product) => {
                return <ProductList key={product.id} product={product}/>
            })}
        </div>
    )
}

export default Home