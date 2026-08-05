/* eslint-disable no-unused-vars */
import { useContext, useState } from "react";
import { assets } from "../assets/assets.js";
import { Link, NavLink } from "react-router-dom";
import { ShopContext } from "../context/ShopContext.jsx";
import { useLocation } from 'react-router-dom';
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "./LanguageSwitcher.jsx";

const Navbar = () => {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);
  const location = useLocation(); // Get the current location
  // Check if the current path is "/collection"
  const isCollectionPage = location.pathname === '/collection';

  const { setShowSearch, getCartCount, navigate, accessToken, setAccessToken, setCartItems } = useContext(ShopContext);

  const logout = () => {
    navigate('/login')
    localStorage.removeItem('accessToken');
    setAccessToken('');
    setCartItems({});
  }

  return (
    // Logo section
    <div className="flex items-center justify-between pt-5 font-medium">
      <Link to="/">
        <img src={assets.logo} className="w-36" alt="" />
      </Link>

      <ul className="hidden sm:flex gap-5 text-base text-gray-700">
        <NavLink to="/" className="flex flex-col items-center gap-1">
          <p>{t("nav.home")}</p>
          <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
        </NavLink>
        <NavLink to="/collection" className="flex flex-col items-center gap-1">
          <p>{t("nav.shop")}</p>
          <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
        </NavLink>
        <NavLink to="/about" className="flex flex-col items-center gap-1">
          <p>{t("nav.about")}</p>
          <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
        </NavLink>
        <NavLink to="/contact" className="flex flex-col items-center gap-1">
          <p>{t("nav.contact")}</p>
          <hr className="w-2/4 border-none h-[1.5px] bg-gray-700  hidden" />
        </NavLink>
      </ul>
      {/* Right corner side of navbar */}
      <div className="flex items-center gap-6">

        <LanguageSwitcher />

        <div>
          {/* Conditionally render the icon based on the path */}
          {isCollectionPage && (
            <img
              onClick={() => setShowSearch(true)}
              src={assets.search_icon}
              className="w-5 cursor-pointer"
              alt="Search Icon"
            />
          )}
        </div>

        <NavLink to="/contact" className="flex flex-col items-center gap-1 group">
          <p className="bg-[#1a5d1a] text-white px-4 py-2 rounded-full text-[10px]  sm:text-xs font-medium cursor-pointer hover:bg-[#144514] transition-colors text-center">{t("nav.bulkOrder")}</p>
        </NavLink>

        <div className="group relative">

          <img
            onClick={() => accessToken ? null : navigate('login')}
            className="w-5 cursor-pointer"
            src={assets.profile_icon}
            alt=""
          />

          {/* Dropdown Menu */}
          {
            accessToken &&
            <div className="group-hover:block hidden absolute dropdown-menu right-0 pt-4 z-50">
              <div className="flex flex-col gap-2 w-48 py-4 px-6 bg-white text-gray-700 rounded-lg shadow-xl border border-gray-100">
                <p
                  onClick={() => navigate('/orders')}
                  className="cursor-pointer hover:text-[#005f56] transition-colors py-1 hover:pl-1 font-medium"
                >
                  {t("nav.myOrders")}
                </p>
                <hr className="border-gray-100" />
                <p
                  onClick={logout}
                  className="cursor-pointer hover:text-red-500 transition-colors py-1 hover:pl-1 font-medium"
                >
                  {t("nav.logout")}
                </p>
              </div>
            </div>
          }
        </div>
        <Link to="/cart" className="relative">
          <img src={assets.cart_icon} className="w-5 min-w-5" alt="" />
          <p className="absoulte right-[-5px] bottom-[-5px] w-4 text-center leading-4 bg-black text-white aspect-square rounded-full text-[8px]">
            {getCartCount()}
          </p>
        </Link>
        <img
          onClick={() => setVisible(true)}
          className="w-5 cursor-pointer sm:hidden"
          src={assets.menu_icon}
          alt=""
        />
      </div>

      {/* Side Menubar for small screen */}
      <div
        className={`absolute top-0 right-0 bottom-0 overflow-hidden bg-[#fdfaf5] transition-all 
          ${visible ? "w-full" : "w-0"}`}
      // ternary operator
      >
        <div className="flex flex-col text-gray-600 ">
          <div
            onClick={() => setVisible(false)}
            className="flex items-center gap-4 p-3 cursor-pointer"
          >
            <img className="h-4 rotate-180" src={assets.dropdown_icon} alt="" />
            <p>{t("nav.back")}</p>
          </div>
          <NavLink
            onClick={() => setVisible(false)}
            className="py-2 pl-6 border"
            to="/"
          >
            {t("nav.home")}
          </NavLink>
          <NavLink
            onClick={() => setVisible(false)}
            className="py-2 pl-6 border"
            to="/collection"
          >
            {t("nav.collection")}
          </NavLink>
          <NavLink
            onClick={() => setVisible(false)}
            className="py-2 pl-6 border"
            to="/about"
          >
            {t("nav.about")}
          </NavLink>
          <NavLink
            onClick={() => setVisible(false)}
            className="py-2 pl-6 border"
            to="/contact"
          >
            {t("nav.contact")}
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
