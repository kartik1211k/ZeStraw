import { assets } from "../assets/assets"
import { useTranslation } from "react-i18next"

const OurPolicy = () => {
    const { t } = useTranslation();
    return (
        <div className="flex flex-col sm:flex-row justify-around gap-12 sm:gap-2 text-center py-20 text-xs sm:text-sm md:text-base text-gray-700">
            <div>
                <img src={assets.exchange_icon} className="w-12 m-auto mb-5" alt="" />
                <p className="font-semibold">{t("policy.exchangeTitle")}</p>
                <p className="text-gray-400">{t("policy.exchangeDesc")}</p>
            </div>
            <div>
                <img src={assets.quality_icon} className="w-12 m-auto mb-5" alt="" />
                <p className="font-semibold">{t("policy.returnTitle")}</p>
                <p className="text-gray-400">{t("policy.returnDesc")}</p>
            </div>
            <div>
                <img src={assets.support_img} className="w-12 m-auto mb-5" alt="" />
                <p className="font-semibold">{t("policy.supportTitle")}</p>
                <p className="text-gray-400">{t("policy.supportDesc")}</p>
            </div>
        </div>
    )
}

export default OurPolicy