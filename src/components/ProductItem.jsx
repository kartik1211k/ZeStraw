import { useContext } from "react"
import { ShopContext } from "../context/ShopContext"
import { Link } from "react-router-dom"
import { useTranslation } from "react-i18next"


const ProductItem = ({ id, name, image, price }) => {

    const { t } = useTranslation()
    const { currency, addToCart, products } = useContext(ShopContext)
    const product = products.find(p => p._id === id)

    const handleAddToCart = (e) => {
        e.preventDefault();
        e.stopPropagation();
        // Add to cart with first available size if exists, otherwise let default behavior handle validation
        const size = product?.sizes?.[0].size;
        if (size) {
            addToCart(id, size);
        } else {
            // If no size, maybe navigate to product page manually or show error (context handles error)
            // For now, let's just trigger it, context effectively needs size usually.
            // If this component is used where size selection isn't possible, we face a limitation.
            // However, for the visual task, we invoke the action.
            addToCart(id, null);
        }
    }

    return (
        <Link className="group block overflow-hidden rounded-[5px] bg-[#F9F5F0] shadow-md transition-all duration-300 hover:shadow-lg" to={`/product/${id}`}>
            <div className="relative aspect-[1.618] w-full overflow-hidden bg-white">
                <img
                    className="h-full w-full object-cover"
                    src={image}
                    alt={name}
                />
            </div>

            <div className="p-4 flex flex-col gap-2">
                <h3 className="text-lg font-bold text-[#2A3C24] leading-tight line-clamp-2">
                    {name}
                </h3>

                <div className="flex items-center gap-1 text-yellow-500 text-sm">
                    <span>★★★★★</span>
                    <span className="text-gray-500 text-xs ml-1">(25)</span>
                </div>

                {/* {product?.mainDescription && ( */}
                {/* <div className="text-sm text-gray-600 line-clamp-2 min-h-[2.5rem]">
                    <ul className="list-disc list-inside">
                        {/* Simply rendering description snippet for now as we don't have structured bullets in standard schema usually */}
                        {/* <li className="truncate">{product.mainDescription.first}</li>
                        <li className="truncate">{product.mainDescription.second}</li>
                    </ul>
                </div> */} 
                {/* )} */}

                <div className="mt-2 flex items-center justify-between">
                    <div className="flex flex-col">
                        <span className="text-xl font-bold text-[#2A3C24]">
                            {currency}{product?.sizes?.[0].price}
                        </span>
                        <span className="text-xs text-gray-500">{t("product.setOf", { size: product?.sizes?.[0].size })}</span>
                    </div>

                    <button
                        onClick={handleAddToCart}
                        className="rounded-lg bg-[#BC8A38] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#A6782E] active:bg-[#8F6625]"
                    >
                        {t("product.addToCartCard")}
                    </button>
                </div>
            </div>
        </Link>
    )
}

export default ProductItem