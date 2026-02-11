import Title from '../components/Title'
import NewsLetterBox from '../components/NewsLetterBox'
import { assets } from '../assets/assets'

function About() {
  return (
    <div>

      <div className='text-2xl text-center pt-8 '>
        <Title text1={'ABOUT'} text2={'US'} />
      </div>

      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img className='w-full md:max-w-[450px]' src={assets.about_img} alt="" />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
          <h2 className='text-2xl font-semibold text-[#2A3C24]'>Hey, it's us, Zestraw! </h2>
          <p>We're on a mission to <b>SHAKE UP THE WORLD</b> with our eco-friendly disposable tableware -  to make sustainability deliciously simple. And we're doing it with a bang! By turning India's abundant rice straw and husk into awesome, eco-friendly products, we're reducing waste, promoting sustainability, and making eco-friendly choices accessible to all. </p>
          <p>Since our inception, we`ve worked tirelessly to curate a diverse selection of high-quality
            products that cater to every taste and preference. From fashion and beauty to
            electronics and home essentials, we offer an extensive collection sourced from trusted
            brands and suppliers.</p>
          <b className='text-gray-800'>Our Mission</b>
          <p>Every year, millions of tonnes of rice straw are burnt in the fields, choking India's air with toxic gases and particulate matter. In fact, parali (rice straw) burning contributes to a staggering 40% of Delhi's air pollution during peak seasons! This air pollution is CHOKING INDIA, costing the country a whopping 9% of its GDP every year. And if that's not enough, India's plastic waste problem is just as alarming – we're talking 9.3 MILLION TONNES annually!</p>

          <p>But we're not here to just throw numbers at you. We're here to be part of the solution. By using rice straw and husk – stuff that's usually burnt or wasted – we're helping reduce air pollution and giving these agri-waves a second life. </p>
        </div>
      </div>

      <div className='text-xl py-4'>
        <Title text1={'WHY'} text2={'CHOOSE US'} />
      </div>

      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Quality Assuarnce:</b>
          <p>
            We meticulously select and vet each
            product to ensure it meets our stringent
            quality standards.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Convenience:</b>
          <p>With our user-friendly interface and hassle-
            free ordering process, shopping has never
            been easier.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Exceptional Customer Service:</b>
          <p>Our team of dedicated professionals is here to
            assist you the way, ensuring your satisfaction is our
            top priority.</p>
        </div>
      </div>

      <NewsLetterBox />

    </div>
  )
}

export default About
