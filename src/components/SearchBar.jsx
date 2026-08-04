/* eslint-disable no-unused-vars */
import { useContext, useEffect, useState } from "react"
import { ShopContext } from "../context/ShopContext"
import { assets } from "../assets/assets"
import { useLocation } from "react-router-dom"
import { useTranslation } from "react-i18next"

import { Search, X } from 'lucide-react';

const SearchBar = () => {

    const { t } = useTranslation()
    const { search, setSearch, showSearch, setShowSearch } = useContext(ShopContext)
    const [visible, setVisible] = useState(false)
    const location = useLocation();

    useEffect(() => {

        if (location.pathname.includes('collection') && showSearch) {
            setVisible(true)
        }
        else {
            setVisible(false)
        }
    }, [location, showSearch])

    // using ternary operator if true then only this div will be return
    return showSearch && visible ? (
        <div className=" border-b bg-[#fdfaf5] text-center">
            <div className="inline-flex items-center bg-white justify-center border border-gray-400 px-5 py-2 my-5 mx-3 rounded-full w-3/4 sm:w-1/2">
                <input value={search} onChange={(e) => setSearch(e.target.value)} className="flex-1 outline-none bg-inherit text-sm" type="text" placeholder={t("search.placeholder")} />
                <Search className="w-4 h-4 text-gray-500" />
            </div>
            <X onClick={() => setShowSearch(false)} className="inline w-5 h-5 cursor-pointer text-gray-600 hover:text-red-500 transition-colors" />

        </div>
    ) : null
}

export default SearchBar