import { useEffect } from "react";
import axios from "axios";
import { backendurl } from "../../../../Admin/app/root";
import Cookies from "js-cookie";
import { useState } from "react";
import { redirect } from "react-router";

const OrderComponents = () => {
  const token = Cookies.get("Token");
  const [OrderData, setOrderData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const resp = await axios.get(`${backendurl}/order/getUserOrder`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const result = resp.data;
        if (result.data) {
          setOrderData(result.message);
        }
      } catch (e) {
        console.log(e);
      }
    };
    fetchData();
  }, []);

  const DownloadHandle = async (orderPDfLink) => {
    window.open(orderPDfLink, "_blank");
  };

  return (
    <div className="w-full flex justify-center py-5">
      <div className=" w-[85%]">
        <h1 className="text-2xl font-bold border-b-1 border-gray-600 pb-2">
          Cart Items
        </h1>

        {OrderData.map((val, index) => {
          const AllProduct = val.Product_id;
          return (
            <div key={index}>
              {AllProduct.map((val1, index1) => (
                <div
                  key={index1}
                  className="flex justify-between align-middle border-b-1 border-gray-600"
                >
                  <div className="flex py-2">
                    <div className="w-[15%]">
                      <img width="400" src={val1.ProductImage} alt="" />
                    </div>
                    <div className="pl-3 my-auto">
                      <h1 className="font-bold">{val1.Name}</h1>
                      <div className="flex justify-between w-[50%]">
                        <p>${val1.ProductPrice}</p>
                        <p>Quantity:{val1.Quantity}</p>
                      </div>
                      <div>
                        <p>Date: {val.createdAt}</p>
                      </div>
                      <div>
                        <p>Payment: {val.PaymentMode}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex align-middle my-auto  w-[30%] justify-between">
                    <div className="my-auto flex align-middle">
                      <div className="w-2 h-2 my-auto mr-2 rounded-2xl bg-red-500"></div>
                      <p>{val.DeliveryStatus}</p>
                    </div>
                    <div>
                      <button className="bg-gray-200 border-1 border-gray-500 py-1.5 px-5 rounded-2xl text-[14px] cursor-pointer">
                        Track Order
                      </button>
                    </div>
                    <div>
                      <button
                        className="bg-red-500 border-1 border-gray-500 py-1.5 px-5 rounded-2xl text-[14px] cursor-pointer"
                        onClick={() => DownloadHandle(val.OrderPdf)}
                      >
                        Download Bill
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OrderComponents;
