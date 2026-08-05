import { useContext, useEffect, useState } from "react"
import { ShopContext } from "../context/ShopContext"
import Title from "../components/Title"
import axios from "axios";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";
function Orders() {


  const { t } = useTranslation();
  const { backendURL, accessToken, currency } = useContext(ShopContext);

  const [orderData, setOrderData] = useState([]);


  const loadOrderData = async () => {

    try {

      if (!accessToken) {
        return null
      }

      const response = await axios.post(`${backendURL}/api/order/userOrders`, {}, { headers: { accessToken } });
      // console.log(response.data);

      if (response.data.success) {
        let allOrdersItem = []
        response.data.orders.map((order) => {
          order.items.map((item) => {
            item['status'] = order.status;
            item['payment'] = order.payment;
            item['paymentMethod'] = order.paymentMethod;
            item['date'] = order.date;

            allOrdersItem.push(item)
          })
        })
        // console.log(allOrdersItem);
        setOrderData(allOrdersItem.reverse());

      }
    } catch (error) {
      toast.error(error.message);
    }

  }
  useEffect(() => {
    loadOrderData()
  }, [accessToken])

  return (
    <div className="pt-16">
      <div className="text-2xl flex items-center gap-2">
        <Title text1={t("titles.myOrders1")} text2={t("titles.myOrders2")} />
        {accessToken && orderData.length > 0 && <span className="text-lg text-gray-500 font-medium">({orderData.length})</span>}
      </div>

      {!accessToken ? (
        <div className="flex bg-[#fdfaf5] flex-col items-center shadow-[10px_10px_0px_0px_#000000] justify-center py-20 rounded-lg mt-8 border-2 border-gray-200">
          <p className="text-xl font-medium text-gray-700">{t("orders.pleaseLogIn")}</p>
          <p className="text-gray-500 mt-2">{t("orders.mustBeLoggedIn")}</p>
        </div>
      ) : (
        <div className="flex flex-col gap-6 mt-8">
          {/* ... mapped orders ... */}
          {
            orderData.length === 0 ? (
              <div className="text-center py-10 text-gray-500">{t("orders.noOrders")}</div>
            ) : (
              orderData.map((item, index) => (
                <div key={index} className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">

                  <div className="flex items-start gap-6 flex-1">
                    <img className="w-20 h-20 object-cover rounded-md border border-gray-100" src={item.image[0]} alt={item.name} />

                    <div className="flex-1">
                      <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-1">{item.name}</h3>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-600 mb-2">
                        <p className="flex items-center gap-1 font-medium text-black">
                          {currency}{item.price}
                        </p>
                        <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                        <p>{t("orders.qty")} <span className="font-medium text-gray-800">{item.quantity}</span></p>
                        <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                        <p>{t("orders.size")} <span className="font-medium text-gray-800">{item.size}</span></p>
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 text-xs sm:text-sm text-gray-500">
                        <p>{t("orders.orderedOn")} <span className="text-gray-700 font-medium">{item.date ? new Date(item.date).toDateString() : t("orders.na")}</span></p>
                        <p className="hidden sm:block text-gray-300">|</p>
                        <p>{t("orders.payment")} <span className="text-gray-700 font-medium uppercase">{item.paymentMethod}</span></p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-row md:flex-col items-center md:items-end justify-between gap-4 md:w-48">
                    <div className="flex items-center gap-2">
                      <span className={`w-2.5 h-2.5 rounded-full ${item.status === 'Delivered' ? 'bg-green-500' : 'bg-orange-500'}`}></span>
                      <p className="text-sm font-medium text-gray-700">{item.status}</p>
                    </div>

                    <button
                      onClick={loadOrderData}
                      className="px-6 py-2 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded text-sm font-medium text-gray-700 transition-colors"
                    >
                      {t("orders.trackOrder")}
                    </button>
                  </div>

                </div>
              ))
            )
          }
        </div>
      )}
    </div>
  )
}

export default Orders