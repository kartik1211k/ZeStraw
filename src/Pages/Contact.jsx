import Title from "../components/Title";
import { assets } from "../assets/assets";
import NewsLetterBox from "../components/NewsLetterBox";
import { useTranslation } from "react-i18next";

function Contact() {
  const { t } = useTranslation();
  return (
    <div>
      <div className='text-2xl text-center pt-10'>
        <Title text1={t("titles.contact1")} text2={t("titles.contact2")} />
      </div>

      <div className='my-10 flex flex-col md:flex-row justify-center gap-10 mb-28 px-4'>
        <img className='w-full md:max-w-[480px] max-w-[300px]' src={assets.contact_img} alt="Contact" />

        <div className='flex flex-col justify-center items-start gap-6'>
          <p className='font-semibold text-xl text-gray-600'>{t("contact.ourStore")}</p>
          <p className='text-gray-500'>{t("contact.addressLine1")} <br /> {t("contact.addressLine2")}</p>
          <p className='text-gray-500'>{t("contact.tel")} <br /> {t("contact.emailLine")}</p>
        </div>
      </div>

      <NewsLetterBox />
    </div>
  );
}

export default Contact;
