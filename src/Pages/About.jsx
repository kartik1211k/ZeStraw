import Title from '../components/Title'
import NewsLetterBox from '../components/NewsLetterBox'
import { assets } from '../assets/assets'
import { useTranslation } from 'react-i18next'

function About() {
  const { t } = useTranslation();
  return (
    <div>

      <div className='text-2xl text-center pt-8 '>
        <Title text1={t("titles.about1")} text2={t("titles.about2")} />
      </div>

      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img className='w-full md:max-w-[450px]' src={assets.about_img} alt="" />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
          <h2 className='text-2xl font-semibold text-[#2A3C24]'>{t("about.heading")}</h2>
          <p>{t("about.intro")}</p>
          <p>{t("about.history")}</p>
          <b className='text-gray-800'>{t("about.missionTitle")}</b>
          <p>{t("about.mission1")}</p>

          <p>{t("about.mission2")}</p>
        </div>
      </div>

      <div className='text-xl py-4'>
        <Title text1={t("titles.whyChoose1")} text2={t("titles.whyChoose2")} />
      </div>

      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>{t("about.qualityTitle")}</b>
          <p>{t("about.qualityDesc")}</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>{t("about.convenienceTitle")}</b>
          <p>{t("about.convenienceDesc")}</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>{t("about.serviceTitle")}</b>
          <p>{t("about.serviceDesc")}</p>
        </div>
      </div>

      <NewsLetterBox />

    </div>
  )
}

export default About
