
import React from 'react';
import { NavLink } from 'react-router-dom';
import { categoryData } from '../data/category';
import { useTranslation } from 'react-i18next';

const ProductNavbar = () => {
    const { t } = useTranslation();
    return (
        <div className='flex items-center bg-[#fdfaf5] justify-center gap-4 py-4 text-base font-medium text-[#005f56] border-b border-gray-200 overflow-x-auto whitespace-nowrap px-4 w-full'>
            <NavLink to='/collection' end className={({ isActive }) => `hover:text-green-800 transition-colors ${isActive ? 'text-green-800 underline' : ''}`}>
                {t("productNavbar.shopAll")}
            </NavLink>
            <span className='text-gray-300'>|</span>

            {categoryData.map((item, index) => (
                <React.Fragment key={index}>
                    <NavLink to={item.to} className={({ isActive }) => `hover:text-green-800 transition-colors capitalize ${isActive ? 'text-green-800 underline' : ''}`}>
                        {item.name}
                    </NavLink>
                    {index < categoryData.length - 1 && <span className='text-gray-300'>|</span>}
                </React.Fragment>
            ))}
        </div>
    );
};

export default ProductNavbar;
