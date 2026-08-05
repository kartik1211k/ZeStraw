import { useContext, useState } from "react"
import { assets } from "../assets/assets"
import CartTotal from "../components/CartTotal"
import Title from "../components/Title"
import { ShopContext } from "../context/ShopContext";
import { toast } from "react-toastify";
import axios from "axios";
import { useTranslation } from "react-i18next";

function PlaceOrder() {

    const { t } = useTranslation();
    const [payMethod, setPayMethod] = useState('COD');  // Initial state is 'COD'
    const { navigate, getCartAmount, cartItems, setCartItems, backendURL, accessToken, delivery_fee, products } = useContext(ShopContext)

    const [formData, setFormData] = useState(

        {
            firstName: '',
            lastName: '',
            email: '',
            street: '',
            city: '',
            state: '',
            zipcode: '',
            country: '',
            phone: ''

        }
    )

    const onchangeHandler = (event) => {
        const name = event.target.name
        const value = event.target.value

        setFormData(data => ({ ...data, [name]: value }))
    }

    const onSubmitHandler = async (e) => {
        e.preventDefault();
        const accessToken = localStorage.getItem('accessToken');
        console.log('Access Token:', accessToken);  // This will show the token in the console

        try {

            let orderItems = [];

            for (const items in cartItems) {
                for (const item in cartItems[items]) {
                    if (cartItems[items][item] > 0) {
                        const itemInfo = structuredClone(products.find(product => product._id === items))
                        if (itemInfo) {
                            itemInfo.size = item
                            itemInfo.quantity = cartItems[items][item]
                            orderItems.push(itemInfo)
                        }
                    }
                }
            }

            // console.log(orderItems);
            let orderData = {
                address: formData,
                items: orderItems,
                amount: getCartAmount() + delivery_fee
            }

            if (payMethod === 'COD') {
                try {
                    // API call for COD

                    console.log('Access Token:', accessToken);  // Log the token to ensure it's set

                    const response = await axios.post(`${backendURL}/api/order/cod`, orderData, { headers: { accesstoken: accessToken } })
                    console.log(response.data);

                    if (response.data.success) {
                        setCartItems({});
                        navigate('/orders');
                    } else {
                        console.log(response.data.message)
                        toast.error(response.data.message)
                    }
                } catch (error) {
                    console.log(error);
                    toast.error(error.message);
                }
            }
            else {

                const responseStripe = await axios.post(`${backendURL}/api/order/stripe`, orderData, { headers: { accesstoken: accessToken } })
                if (responseStripe.data.success) {
                    const { session_url } = responseStripe.data
                    window.location.replace(session_url)
                } else {
                    console.log(responseStripe.data.message)
                    toast.error(responseStripe.data.message)
                }
            }

        } catch (error) {
            console.log(error);
        }

    }

    return (
        <form onSubmit={onSubmitHandler} className="flex flex-col md:flex-row justify-between gap-10 pt-5 sm:pt-14 min-h-[80vh] border-t">
            {/* Left side of Page */}
            <div className="flex flex-col gap-6 w-full md:max-w-[480px]">
                <div className="text-xl sm:text-2xl my-3">
                    <Title text1={t("titles.delivery1")} text2={t("titles.delivery2")} />
                </div>
                <div className="flex gap-3">
                    <input required onChange={onchangeHandler} name="firstName" value={formData.firstName} className="border border-gray-300 rounded-md py-2 px-3.5 w-full focus:outline-none focus:ring-1 focus:ring-green-500" type="text" placeholder={t("placeOrder.firstName")} />
                    <input required onChange={onchangeHandler} name="lastName" value={formData.lastName} className="border border-gray-300 rounded-md py-2 px-3.5 w-full focus:outline-none focus:ring-1 focus:ring-green-500" type="text" placeholder={t("placeOrder.lastName")} />
                </div>
                <input required onChange={onchangeHandler} name="email" value={formData.email} className="border border-gray-300 rounded-md py-2 px-3.5 w-full focus:outline-none focus:ring-1 focus:ring-green-500" type="email" placeholder={t("placeOrder.email")} />
                <input required onChange={onchangeHandler} name="street" value={formData.street} className="border border-gray-300 rounded-md py-2 px-3.5 w-full focus:outline-none focus:ring-1 focus:ring-green-500" type="text" placeholder={t("placeOrder.street")} />
                <div className="flex gap-3">
                    <input required onChange={onchangeHandler} name="city" value={formData.city} className="border border-gray-300 rounded-md py-2 px-3.5 w-full focus:outline-none focus:ring-1 focus:ring-green-500" type="text" placeholder={t("placeOrder.city")} />
                    <input required onChange={onchangeHandler} name="state" value={formData.state} className="border border-gray-300 rounded-md py-2 px-3.5 w-full focus:outline-none focus:ring-1 focus:ring-green-500" type="text" placeholder={t("placeOrder.state")} />
                </div>
                <div className="flex gap-3">
                    <input required onChange={onchangeHandler} name="zipcode" value={formData.zipcode} className="border border-gray-300 rounded-md py-2 px-3.5 w-full focus:outline-none focus:ring-1 focus:ring-green-500" type="number" placeholder={t("placeOrder.zipcode")} />
                    <input required onChange={onchangeHandler} name="country" value={formData.country} className="border border-gray-300 rounded-md py-2 px-3.5 w-full focus:outline-none focus:ring-1 focus:ring-green-500" type="text" placeholder={t("placeOrder.country")} />
                </div>
                <input required onChange={onchangeHandler} name="phone" value={formData.phone} className="border border-gray-300 rounded-md py-2 px-3.5 w-full focus:outline-none focus:ring-1 focus:ring-green-500" type="number" placeholder={t("placeOrder.phone")} />
            </div>

            {/* Right side of page */}
            <div className="mt-8 md:mt-0 w-full md:max-w-[480px]">
                <div className="mt-8 min-w-80">
                    <CartTotal />
                </div>

                <div className="mt-12">
                    <Title text1={t("titles.payment1")} text2={t("titles.payment2")} />
                    {/* Payment Method Selection */}
                    <div className="flex gap-4 flex-col lg:flex-row mt-4">
                        {/* Stripe Option */}
                        <div onClick={() => { setPayMethod('stripe'); toast.info(t("placeOrder.codOnly")) }} className={`flex items-center gap-3 border p-3 px-4 cursor-pointer rounded-md hover:bg-gray-50 transition-all ${payMethod === 'stripe' ? 'border-green-500 bg-green-50' : 'border-gray-200'}`}>
                            <p className={`min-w-3.5 h-3.5 border rounded-full ${payMethod === 'stripe' ? 'bg-green-500 border-green-500' : ''}`}></p>
                            <img className="h-5 mx-4" src={assets.stripe_logo} alt="Stripe" />
                        </div>
                        {/* Razorpay Option */}
                        <div onClick={() => { setPayMethod('razorpay'); toast.info(t("placeOrder.codOnly")) }} className={`flex items-center gap-3 border p-3 px-4 cursor-pointer rounded-md hover:bg-gray-50 transition-all ${payMethod === 'razorpay' ? 'border-green-500 bg-green-50' : 'border-gray-200'}`}>
                            <p className={`min-w-3.5 h-3.5 border rounded-full ${payMethod === 'razorpay' ? 'bg-green-500 border-green-500' : ''}`}></p>
                            <img className="h-5 mx-4" src={assets.razorpay_logo} alt="Razorpay" />
                        </div>
                        {/* COD Option */}
                        <div onClick={() => setPayMethod('COD')} className={`flex items-center gap-3 border p-3 px-4 cursor-pointer rounded-md hover:bg-gray-50 transition-all ${payMethod === 'COD' ? 'border-green-500 bg-green-50' : 'border-gray-200'}`}>
                            <p className={`min-w-3.5 h-3.5 border rounded-full ${payMethod === 'COD' ? 'bg-green-500 border-green-500' : ''}`}></p>
                            <p className="text-gray-700 text-sm font-medium mx-4">{t("placeOrder.cashOnDelivery")}</p>
                        </div>
                    </div>

                    <div className="w-full text-end mt-8 ">
                        <button type="submit" className="bg-[#1a5d1a] hover:bg-[#144514] transition-colors text-white px-16 py-3 text-sm rounded-sm font-medium w-full sm:w-auto">{t("placeOrder.placeOrder")}</button>
                    </div>
                </div>
            </div>
        </form>
    )
}

export default PlaceOrder
