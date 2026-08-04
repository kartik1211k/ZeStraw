/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/assets";
import RelatedProducts from "../components/RelatedProducts"
import ProductNavbar from "../components/ProductNavbar";
import { useTranslation } from "react-i18next";

const Product = () => {

    const { t } = useTranslation();
    const { productId } = useParams();
    const { products, currency, addToCart } = useContext(ShopContext);
    const [productData, setProductData] = useState(false);
    const [image, setImage] = useState('');
    const [set, setSet] = useState('');
    const [quantity, setQuantity] = useState(1);
    const [activeTab, setActiveTab] = useState('description');

    const fetchProductData = async () => {
        products.map((item => {
            if (item._id === productId) {
                setProductData(item)
                // console.log(item)
                setImage(item.image[0]);// Set the first image as the main image initially
                if (item.sizes && item.sizes.length > 0) {
                    setSet(item.sizes[0].size);
                }
                return null;
            }
        }))
    }

    useEffect(() => {
        fetchProductData()
    }, [productId, products])


    return productData ? (
        <div className="transition-opacity ease-in duration-500 opacity-100">
            <ProductNavbar />
            <div className="pt-10">
                {/*-------------- Product data --------------*/}
                <div className="flex gap-12 sm:gap-12 flex-col sm:flex-row">

                    {/*-------------- Product Images-------------- */}

                    <div className="flex-1 flex flex-col-reverse gap-3 sm:flex-row">
                        <div className="flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[18.7%] w-full">
                            {/* logic for displaying product images */}
                            {
                                productData.image.map((item, index) => (
                                    <div key={index} onClick={() => setImage(item)} className="w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer">
                                        <img
                                            src={item}
                                            className={`w-full aspect-square object-contain rounded-[120px] bg-white hover:opacity-100 transition-opacity duration-200 ${item === image ? 'border-2 border-orange-500 opacity-100' : 'opacity-70'}`}
                                            alt=""
                                        />
                                    </div>
                                ))
                            }
                        </div>
                        <div className="w-full sm:w-[80%] rounded-[80px] overflow-hidden">
                            <div className="aspect-square w-full bg-white rounded-[80px]">
                                <img className="w-full h-full object-contain rounded-[120px] shadow-sm" src={image} alt="" />
                            </div>
                        </div>
                    </div>
                    {/* ---------Product Info--------- */}
                    <div className="flex-1">
                        <h1 className="font-medium text-2xl mt-2">{productData.name}</h1>
                        <div className="flex items-center gap-1 mt-2 ">
                            <img src={assets.star_icon} alt="" className="w-3 5" />
                            <img src={assets.star_icon} alt="" className="w-3 5" />
                            <img src={assets.star_icon} alt="" className="w-3 5" />
                            <img src={assets.star_icon} alt="" className="w-3 5" />
                            <img src={assets.star_dull_icon} alt="" className="w-3 5" />
                            <p className="pl-2">(122)</p>
                        </div>
                        <div className="flex items-center gap-2 mt-5">
                            <p className="text-3xl font-medium">
                                {currency}
                                {(productData.sizes.find(s => s.size === set)?.price)}
                            </p>
                        </div>
                        <p className="mt-5 text-gray-500 md:w-4/5">{productData.mainDescription.first}</p>
                        <div className="flex flex-col gap-4  my-8">
                            <p>{t("product.selectSet")}</p>
                            <div className="flex gap-2">
                                {productData.sizes.map((item, index) => (
                                    <button onClick={() => setSet(item.size)} className={`border py-2 px-4 bg-gray-100 ${item.size === set ? 'border-orange-500' : ''}`} key={index} >{item.size}</button>
                                ))
                                }
                            </div>
                        </div>

                        <div className="flex items-center gap-4 my-6">
                            <p>{t("product.quantity")}</p>
                            <div className="flex items-center border border-gray-300 rounded overflow-hidden">
                                <button
                                    onClick={() => setQuantity(prev => prev > 1 ? prev - 1 : 1)}
                                    className="px-3 py-1 bg-gray-100 hover:bg-gray-200 transition-colors"
                                >-</button>
                                <span className="px-5 py-1 text-center min-w-[50px]">{quantity}</span>
                                <button
                                    onClick={() => setQuantity(prev => prev + 1)}
                                    className="px-3 py-1 bg-gray-100 hover:bg-gray-200 transition-colors"
                                >+</button>
                            </div>
                        </div>
                        <button onClick={() => addToCart(productData._id, set, quantity)} className="bg-black text-white px-8 py-3 text-sm active:bg-gray-700">{t("product.addToCart")}</button>
                        <hr className="mt-8 sm:w-4/5" />
                        <div className="text-sm text-gray-500 mt-5 flex flex-col gap-1 ">
                            <p>{t("product.original")}</p>
                            <p>{t("product.cod")}</p>
                            <p>{t("product.easyReturns")}</p>
                        </div>
                    </div>
                </div>
                {/* ---------Description & Review Section------------- */}
                <div className="mt-20">
                    <div className="flex border-b border-gray-200">
                        <button
                            onClick={() => setActiveTab('description')}
                            className={`px-5 py-3 text-sm transition-colors ${activeTab === 'description' ? 'font-bold text-black border-b-2 border-black' : 'text-gray-500 hover:text-black'}`}
                        >
                            {t("product.descriptionTab")}
                        </button>
                        <button
                            onClick={() => setActiveTab('reviews')}
                            className={`px-5 py-3 text-sm transition-colors ${activeTab === 'reviews' ? 'font-bold text-black border-b-2 border-black' : 'text-gray-500 hover:text-black'}`}
                        >
                            {t("product.reviewsTab")}
                        </button>
                    </div>
                    <div className="flex flex-col gap-6 px-6 py-8 text-sm text-gray-600 leading-relaxed bg-[#fdfaf5] rounded-b-lg min-h-[150px]">
                        {activeTab === 'description' ? (
                            <>
                                <p>{productData.mainDescription.first}</p>
                                <p>{productData.mainDescription.second}</p>
                                <ul className="list-disc pl-5">
                                    {productData.mainDescription.keyFeatures.map((item, index) => (
                                        <li key={index}>{item}</li>
                                    ))}
                                </ul>
                                <p>{productData.mainDescription.third}</p>
                                <p className="font-bold">{productData.mainDescription.fourth}</p>
                            </>
                        ) : (
                            <div className="flex flex-col gap-4">
                                <p><strong>{t("product.reviewer1")}</strong> <span className="text-yellow-500">★★★★★</span></p>
                                <p>{t("product.review1")}</p>
                                <hr className="border-gray-200" />
                                <p><strong>{t("product.reviewer2")}</strong> <span className="text-yellow-500">★★★★☆</span></p>
                                <p>{t("product.review2")}</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* ---------Display Related Products ------------- */}


                <RelatedProducts category={productData.category} />

            </div>
        </div>
    ) : <div className="opacity-0 "></div>
}

export default Product