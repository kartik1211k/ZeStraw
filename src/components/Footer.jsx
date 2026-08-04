import { assets } from "../assets/assets"
import { Link } from 'react-router-dom'
import { useTranslation } from "react-i18next"

const Footer = () => {
    const { t } = useTranslation();
    return (
        <div>
            <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm">
                <div>
                    <img src={assets.logo} className="mb-5 w-32" alt="" />
                    <p className="w-full md:w-2/3 text-gray-600">
                        {t("footer.description")}
                    </p>
                </div>
                <div>
                    <p className="text-xl font-medium mb-5">{t("footer.company")}</p>
                    <ul className="flex flex-col gap-1 text-gray-600">
                        <Link to='/'><li>{t("footer.home")}</li></Link>
                        <Link to='/about'><li>{t("footer.aboutUs")}</li></Link>
                        <Link to='/orders'><li>{t("footer.delivery")}</li></Link>
                        <Link to='/about'><li>{t("footer.privacy")}</li></Link>
                        <Link to='/contact'><li>{t("footer.contact")}</li></Link>
                    </ul>
                </div>
                <div>
                    <p className="text-xl font-medium mb-5">{t("footer.getInTouch")}</p>
                    <ul className="flex flex-col gap-1 text-gray-600" >
                        <li>+91 1234567890</li>
                        <li>zestraw@gmail.com</li>
                    </ul>
                </div>
            </div>
            <div>
                <hr />
                <p className="py-5 text-sm text-center">{t("footer.copyright")}</p>
            </div>
        </div>
    )
}

export default Footer