/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
import { useContext, useEffect, useState } from "react"
import { ShopContext } from "../context/ShopContext"
import Title from "../components/Title";
import ProductItem from "./ProductItem";
import { useTranslation } from "react-i18next";

const RelatedProducts = ({ category }) => {

    const { t } = useTranslation();
    const { products } = useContext(ShopContext);
    const [related, setRelated] = useState([]);

    useEffect(() => {
        if (products.length > 0) {

            let productsCopy = products.slice();
            productsCopy = productsCopy.filter((item) => category === item.category)

            // console.log(productsCopy.slice(0, 5));

            setRelated(productsCopy.slice(0, 5))
        }
    }, [products, category])

    return (
        <div className="my-24">
            <div className="text-center text-3xl py-2">
                <Title text1={t("titles.related1")} text2={t("titles.related2")} />
            </div>
            <div className="grid grid-cols-1sm:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6">
                {
                    related.map((item, index) => (
                        <ProductItem
                            key={index}
                            id={item._id}
                            name={item.name}
                            image={item.image}
                        />
                    ))
                }
            </div>

        </div>
    )
}

export default RelatedProducts