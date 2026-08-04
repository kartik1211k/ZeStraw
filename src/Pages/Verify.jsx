/* eslint-disable no-unused-vars */
import React, { useContext, useEffect } from 'react'
import { ShopContext } from '../context/ShopContext'
import { useSearchParams } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useTranslation } from 'react-i18next'

const Verify = () => {

    const { t } = useTranslation()
    const { navigate, accessToken, setCartItems, backendURL } = useContext(ShopContext)
    const [searchParams, setSearchParams] = useSearchParams()

    const verifyPayment = async () => {

        const success = searchParams.get('success')
        const orderId = searchParams.get('orderId')

        try {

            if (!accessToken) {
                return null
            }

            const response = await axios
                .post(`${backendURL}/api/order/verifyStripe`,
                    { success, orderId },
                    {
                        headers:
                            { accesstoken: accessToken }
                    }
                )

            if (response.data.success) {
                setCartItems({})
                navigate('/orders')
            } else {
                navigate('/cart')
            }
        } catch (error) {
            console.log(error);
            toast.error(error.message)

        }
    }

    useEffect(() => {
        verifyPayment()
    }, [accessToken])

    return (
        <div className="py-20 text-center text-gray-600">{t("verify.verifying")}</div>
    )
}

export default Verify