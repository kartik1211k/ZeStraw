import { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const SustainableCard = ({image, name, category, to }) => {
    const { t } = useTranslation();
    return (
        <Link className="group block overflow-hidden rounded-[10px] bg-[#fdfaf5] shadow-md hover:shadow-lg transition-all duration-300 border border-transparent" to={to}>
            <div className="relative overflow-hidden">
                {/* Category Tag */}
                <span className="absolute top-3 left-3 bg-[#1a5d1a] text-white text-[10px] sm:text-xs font-bold px-3 py-1 rounded-sm tracking-widest uppercase z-10 shadow-sm">
                    {category}
                </span>

                {/* Image Container */}
                <div className="h-48 w-full bg-gray-100 overflow-hidden">
                    <img
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
                        src={image}
                        alt={name}
                    />
                </div>
            </div>

            <div className="p-4 sm:p-5 flex flex-col gap-1 relative">
                {/* Decorative leaf (optional, CSS only simplified) */}
                {/* <div className="absolute bottom-0 right-0 w-16 h-16 bg-green-100 opacity-20 rounded-tl-full"></div> */}

                {/* Title */}
                <h3 className="text-xl text-[#1a5d1a] font-medium truncate">{name}</h3>

                {/* Shop Now Button */}
                <button className="mt-2 w-fit bg-[#dda15e] text-white px-4 py-2 rounded shadow-sm text-sm font-bold flex items-center gap-1 group-hover:bg-[#bc8a4f] transition-colors">
                    {t("product.shopNow")} <span className="text-lg leading-none pb-0.5">›</span>
                </button>
            </div>
        </Link>
    );
};

export default SustainableCard;
