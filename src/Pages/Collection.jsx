/* eslint-disable no-unused-vars */
import { useContext, useEffect, useState } from "react"
import { useLocation } from "react-router-dom";
import { ShopContext } from "../context/ShopContext.jsx"
import { assets } from "../assets/assets.js"
import Title from "../components/Title.jsx"
import ProductItem from "../components/ProductItem.jsx"
import { categoryData } from "../data/category.js";
import { useTranslation } from "react-i18next";

function Collection() {

  const { t } = useTranslation();
  const { products, search, showSearch } = useContext(ShopContext);
  const [showFilter, setShowFilter] = useState(false);

  const [category, setCategory] = useState([]);

  const [filterProducts, setFilterProducts] = useState([])
  const [sortType, setSortType] = useState('relavant')
  const location = useLocation();

  // for Main Category
  const toggleCategory = (e) => {
    if (category.includes(e.target.value)) {
      // If the category is already selected, remove it from the array
      setCategory(prev => prev.filter(item => item !== e.target.value));
    } else {
      // If the category is not selected, add it to the array
      setCategory(prev => [...prev, e.target.value]);
    }
  }



  useEffect(() => {
    if (products.length > 0) {
      applyFilter();
    }
  }, [category, search, showSearch, products])

  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const categoryParam = searchParams.get('category');
    if (categoryParam) {
      setCategory([categoryParam.toLowerCase()]);
    }
  }, [location.search]);


  // final logic for filters
  const applyFilter = () => {
    let productsCopy = products.slice();

    // query for search bar to search products:
    if (showSearch && search) {
      productsCopy = productsCopy.filter(item => item.name.toLowerCase().includes(search.toLowerCase()))
    }

    if (category.length > 0) {
      productsCopy = productsCopy.filter(item => category.includes(item.category.toLowerCase()));
    }

    setFilterProducts(productsCopy)
  }

  const sortProduct = () => {

    let filterProductsCopy = filterProducts.slice();

    switch (sortType) {
      case 'low-high':
        setFilterProducts(filterProductsCopy.sort((a, b) => (a.price - b.price)));
        break;

      case 'high-low':
        setFilterProducts(filterProductsCopy.sort((a, b) => (b.price - a.price)));
        break;

      default:
        applyFilter();
        break
    }

  }

  useEffect(() => {
    sortProduct();
  }, [sortType])



  return (
    <div className="flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10">

      {/* filter options  */}
      {/* filter options  */}
      <div className="min-w-60 sm:sticky sm:top-20 sm:self-start bg-[#F9F5F0] p-6 rounded-[10px] shadow-md h-fit">
        {/* if true then make it false , if false then make it true */}
        <p onClick={() => (setShowFilter(!showFilter))} className="my-2 text-xl flex items-center cursor-pointer gap-2 text-[#2A3C24] font-bold tracking-wide">
          {t("collection.filters")}
          {/* for small screens */}
          <img className={`h-3 sm:hidden ${showFilter ? 'rotate-90' : ''}`} src={assets.dropdown_icon} alt="" />
        </p>

        {/* category filter */}
        <div className={`mt-6 ${showFilter ? '' : 'hidden'} sm:block`}>
          <p className="mb-3 text-sm font-bold text-[#2A3C24] uppercase tracking-wider">{t("collection.categories")}</p>
          <div className="flex flex-col gap-3 text-sm font-medium text-gray-700">
            {
              categoryData.map((item, index) => (
                <label className="flex items-center gap-3 cursor-pointer group hover:text-[#2A3C24] transition-colors capitalize" key={index}>
                  <input
                    className="w-4 h-4 accent-green-800 cursor-pointer rounded-sm border-gray-300 focus:ring-0"
                    type="checkbox"
                    value={item.name}
                    onChange={toggleCategory}
                    checked={category.includes(item.name)}
                  />
                  {item.name}
                </label>
              ))
            }
          </div>
        </div>


      </div>
      {/* Right Side  */}
      <div className="flex-1">
        <div className="flex justify-between text-base sm:text-2xl mb-4">
          <Title text1={t("titles.ourProducts1")} text2={t("titles.ourProducts2")} />
          {/* product sort */}
          <select onChange={(e) => setSortType(e.target.value)} className="border border-gray-300 text-sm px-3 py-2 rounded-md bg-white text-gray-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-gray-200 transition-all cursor-pointer">
            <option value="relavant">{t("collection.sortRelevant")}</option>
            <option value="low-high">{t("collection.sortLowHigh")}</option>
            <option value="high-low">{t("collection.sortHighLow")}</option>
          </select>
        </div>

        {/* Map Products */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3  gap-4 gap-y-6">
          {
            filterProducts.length > 0 ? (
              filterProducts.map((item, index) => (
                <ProductItem
                  key={index}
                  id={item._id}
                  name={item.name}
                  image={item.image[0]}
                />
              ))
            ) : (
              <div className="col-span-full flex flex-col items-center justify-center py-20 text-center">
                <p className="text-xl font-medium">{t("collection.noProducts")}</p>
                <p className="text-gray-600 mt-2">{t("collection.tryAdjusting")}</p>
              </div>
            )
          }
        </div>
      </div>
    </div>
  )
}

export default Collection