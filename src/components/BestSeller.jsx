import { useContext, useEffect, useState } from "react"
import { ShopContext } from "../context/ShopContext.jsx"
import Title from "./Title.jsx";
import ProductItem from "./ProductItem.jsx";
import { useTranslation } from "react-i18next";

const BestSeller = () => {

    const { t } = useTranslation();
    const { products } = useContext(ShopContext)

    const [bestSeller, setBestSeller] = useState([]);

    useEffect(() => {
        // in assets.js we have a field for each file as bestseller : true / false
        // hence we have to filter those products only
        const bestProduct = products.filter((item) => (item.bestseller)) // check assets file 
        // console.log(bestProduct)
        // after filteration we only want to show 5 Products.
        setBestSeller(bestProduct.slice(0, 5))
    }, [products])

    // console.log(products);

    return (
        <div className="my-10">
            <div className="text-center text-3xl py-8">
                <Title text1={t("titles.bestSeller1")} text2={t("titles.bestSeller2")} />
                <p className="w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600">
                    {t("home.bestSellerSubtitle")}
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6">
                {
                    bestSeller.map((item, index) => (
                        <ProductItem
                            key={index}
                            id={item._id}
                            image={item.image[0]}
                            name={item.name}
                            price={item.price}
                        />
                    ))
                }
            </div>

        </div>
    )
}

export default BestSeller