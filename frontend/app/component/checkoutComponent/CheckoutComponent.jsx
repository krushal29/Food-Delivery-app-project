import { useState } from "react";
import useCart from "../../hooks/useCart";
import { backendurl } from "../../root";
import Cookies from "js-cookie";
import axios from "axios";
import { useNavigate } from "react-router";
import ClipLoader from "react-spinners/ClipLoader";
import { generatePDF } from "../AllBill/pdfGenerator";
import Invoice from "../AllBill/Invoice";

const CheckoutComponent = () => {
  const token = Cookies.get("Token");
  const navigate = useNavigate();
  const { totalPrice, Product_id, CartData } = useCart(backendurl, token);
  const [loading, setLoading] = useState(false);
  const [ErrorPinCode, setErrorPinCode] = useState("")
  const [File, setFile] = useState({
    FirstName: "",
    LastName: "",
    EmailAddress: "",
    PhoneNumber: "",
    StreetAddress: "",
    City: "",
    State: "",
    ZipCode: "",
    Country: "",
    PaymentMode: "",
  });
  const [orderId, setOrderId] = useState("");
  const [OID,setOID]=useState("")

  const onChaneges = async (e) => {
    const { name, value } = e.target;
    setFile({ ...File, [name]: value });
    console.log(File);
    if (name == "ZipCode") {
      if (value.length == 6) {
        try {
          const fetchData = await axios.post(`${backendurl}/Zipcode/getZipCode`, {
            Zipcode: value
          }, {
            headers: {
              Authorization: `Bearer ${token}`,
            }
          })
          const result = fetchData.data;
          console.log(result);
          if (result.data) {
            setFile({ ...File, "State": result.message.State, "City": result.message.City, "Country": result.message.Country, "ZipCode": result.message.Zipcode })
          }
          else {
            setErrorPinCode("*Our service is not available for this area.");
          }
        } catch (e) {
          console.log(e);
        }
      }
    }

  };

  const formHandler = async () => {
    setLoading(true);
    switch (File.PaymentMode) {
      case "COD":
        try {
          const resp = await axios.post(
            `${backendurl}/order/Checkout`,
            { File, Product_id, Price: totalPrice + 12 },
            {
              headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
              },
            }
          );
          console.log("res",resp);
          const result = resp.data;
          console.log('====================================');
          console.log("result",result);
          console.log('====================================');
          if (result.data) {
            setOrderId(result.OrderId);
            setOID(result.OId)
            const fetchData = await axios.post(
              `${backendurl}/order/PlaceOrderEmail`,
              { File, totalPrice, CartData,OID:result.OId },
              {
                headers: {
                  Authorization: `Bearer ${token}`,
                },
              }
            );
            const file = await generatePDF();
            if (file) {
              const formData = new FormData();
              formData.append("PDF", file, "invoice.pdf");
              formData.append("OrderId", result.OrderId);
              const SavePdf = await axios.post(
                `${backendurl}/order/uploadPDF`,
                formData,
                {
                  headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "multipart/form-data",
                  },
                }
              );
              if (SavePdf.data.success) {
                setLoading(false);
                navigate("/Feedback");
              }
            }
          }
        } catch (e) {
          setLoading(false);
          console.log(e);
        } finally {
          setLoading(false);
        }
        break;
      case "Stripe":
        try {
          const resp = await axios.post(
            `${backendurl}/order/StripePayment`,
            { File, Product_id, Price: totalPrice + 12 },
            {
              headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
              },
            }
          );
          const result = resp.data;
          if (result.data) {
            const { session_url } = result;
            window.location.replace(session_url);
            setOID(result.OId)
            const fetchData = await axios.post(
              `${backendurl}/order/PlaceOrderEmail`,
              { File, totalPrice, CartData,OID:result.OId },
              {
                headers: {
                  Authorization: `Bearer ${token}`,
                },
              }
            );
            const file = await generatePDF();
            if (file) {
              const formData = new FormData();
              formData.append("PDF", file, "invoice.pdf");
              formData.append("OrderId", result.OrderId);
              const SavePdf = await axios.post(
                `${backendurl}/order/uploadPDF`,
                formData,
                {
                  headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "multipart/form-data",
                  },
                }
              );
              if (SavePdf.data.success) {
                setLoading(false);
                navigate("/Feedback");
              }
            }
          } else {
            console.log("Error during payment!");
          }
        } catch (e) {
          console.log(e);
        }
        break;
    }
  };



  return (
    <div className="flex w-full justify-center py-5">
      <Invoice orderId={orderId}  OID={OID}/>
      <div className="flex w-[85%] justify-between">
        <div className="w-[50%]">
          <div className="border-1 py-5">
            <h1 className="text-[25px] text-center font-bold">
              Payment Options
            </h1>
            <div className=" flex gap-10 mt-3 justify-evenly">
              <button
                className="border-1 border-gray-600 font-bold text-blue-600 py-2 px-10 cursor-pointer"
                value="Stripe"
                name="PaymentMode"
                onClick={onChaneges}
              >
                stripe
              </button>
              <button
                className="py-2 px-12 rounded-[5px] cursor-pointer text-[13px] bg-orange-500"
                value="COD"
                name="PaymentMode"
                onClick={onChaneges}
              >
                CASH ON DELIVERY
              </button>
            </div>
          </div>

          <div className="py-5">
            <h1 className="text-3xl font-bold">Shipping Address</h1>

            <div className="w-full flex gap-3 mt-4">
              <input
                type="text"
                placeholder="First Name"
                className="border-1 border-gray-600 w-1/2 py-1 px-2 outline-none rounded-[5px]"
                name="FirstName"
                value={File.FirstName}
                onChange={onChaneges}
              />
              <input
                type="text"
                placeholder="Last Name"
                className="border-1 border-gray-600 w-1/2 py-1 px-2 outline-none rounded-[5px]"
                name="LastName"
                onChange={onChaneges}
                value={File.LastName}
              />
            </div>
            <div className="pt-4">
              <input
                type="email"
                name="EmailAddress"
                id=""
                placeholder="Email Address"
                className="border-1 border-gray-600 w-full py-1 px-2 rounded-[5px] outline-none"
                value={File.EmailAddress}
                onChange={onChaneges}
                required
              />
            </div>
            <div className="pt-4">
              <input
                type="number"
                name="PhoneNumber"
                onChange={onChaneges}
                value={File.PhoneNumber}
                id=""
                placeholder="Phone Number"
                className="border-1 border-gray-600 w-full py-1 px-2 rounded-[5px] outline-none"
                maxLength="10"
              />
            </div>
            <div className="pt-4">
              <input
                type="text"
                placeholder="Street Address"
                className="border-1 border-gray-600 w-full py-1 px-2 outline-none rounded-[5px]"
                value={File.StreetAddress}
                name="StreetAddress"
                onChange={onChaneges}
              />
            </div>
            <div className="w-full flex gap-3 pt-4">
              <div className="w-full">
                <input
                  type="text"
                  placeholder="Zipcode"
                  className="border-1 border-gray-600 w-full py-1 px-2 outline-none rounded-[5px]"
                  name="ZipCode"
                  onChange={onChaneges}
                  value={File.ZipCode}
                  maxLength={6}
                />
                {ErrorPinCode && <p className="text-red-500 ">{ErrorPinCode}</p>}
              </div>
              <div className="w-full">
                <input
                  type="text"
                  placeholder="State"
                  className="border-1 border-gray-600 w-full py-1 px-2 rounded-[5px] outline-none"
                  name="State"
                  onChange={onChaneges}
                  value={File.State}
                  disabled
                />
              </div>
            </div>
            <div className="w-full flex gap-3 pt-4">
              <input
                type="text"
                placeholder="City"
                className="border-1 border-gray-600 w-1/2 py-1 px-2 rounded-[5px] outline-none"
                name="City"
                onChange={onChaneges}
                value={File.City}
                disabled
              />


              <input
                type="text"
                placeholder="Country"
                className="border-1 border-gray-600 w-1/2 py-1 px-2 outline-none rounded-[5px]"
                name="Country"
                onChange={onChaneges}
                value={File.Country}
                disabled
              />
            </div>
          </div>
        </div>

        <div className="w-[30%]">
          <h1 className="text-2xl font-bold">CART TOTALS</h1>
          <div className="flex justify-between pt-2">
            <p>Subtotal</p>
            <p>${totalPrice}</p>
          </div>
          <div className="flex justify-between pt-1">
            <p>Shipping Fee</p>
            <p>$12</p>
          </div>
          <div className="flex justify-between pt-3">
            <p className="font-bold">Total</p>
            <p className="font-bold">${totalPrice + 12}</p>
          </div>
          <div className="bg-black text-white text-center py-2 cursor-pointer mt-5 rounded-[5px]">
            <button className="cursor-pointer" onClick={formHandler}>
              {loading ? (
                <ClipLoader color="white" size="20" />
              ) : (
                "PLACE ORDERS"
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutComponent;
