import { useContext, useEffect, useState } from "react";
// import { ShopContext } from "../context/ShopContext.jsx";
import Title from "./Title.jsx";
// import ProductItem from "./ProductItem.jsx";
import SustainableCard from "./SustainableCard.jsx";
// import { assets } from "../assets/assets.js";
import { categoryData } from "../data/category.js";
import { useTranslation } from "react-i18next";

const LatestCollection = () => {
    const { t } = useTranslation();
    // const { products } = useContext(ShopContext);
    // console.log(products);
    // const [latestProducts, setLatestProducts] = useState([]);

    // useEffect(() => {
    //     // slice takes values from 0 to 12
    //     setLatestProducts(products.slice(0, 12));
    // }, [products]);
    const categoryDataReduced = categoryData.slice(0, 6);
    return (
        <div className="my-10 px-4 sm:px-0">
            <div className="text-center py-8 text-3xl ">
                {/* passing the props */}
                <Title text1={t("titles.shopOur1")} text2={t("titles.shopOur2")} />
                <p className="w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600 mt-2">
                    {t("home.latestSubtitle")}
                </p>
            </div>

            {/*Rendering products from SustainableCard.jsx file */}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6 gap-y-8">
                {categoryDataReduced.map((item, index) => (
                    <div key={index} className={index >= 4 ? "hidden xl:block" : ""}>
                        <SustainableCard
                            image={item.image}
                            name={item.name}
                            to={item.to}
                            category={item.name}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default LatestCollection;
