import { AiFillDelete } from "react-icons/ai";
import Cookies from "js-cookie";
import axios from "axios";
import { backendurl } from "../../root";
import useCart from "../../hooks/useCart";
import { useNavigate } from "react-router";
import { useEffect } from "react";


const CartComponent = () => {
  const token = Cookies.get("Token");
  const navigate=useNavigate();
  const {CartData,totalPrice,getCartData,onQuantity} =useCart(backendurl,token);





  const DeleteHandler = async (product_id) => {
    try {
      const resp = await axios.post(
        `${backendurl}/order/deleteCart`,
        { product_id },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      console.log(resp);
      const result = resp.data;
      if (result.data) {
        await getCartData();
      }
    } catch (e) {
      console.log(e);
    }
  };

  const onFormHandler=()=>{
    navigate('/checkout');
  }


    
  return (
    <div className="w-full flex justify-center py-5">
      <div className=" w-[85%]">
        <h1 className="text-2xl font-bold border-b-1 border-gray-600 pb-2">
          Cart Items
        </h1>

        {CartData?.map((val, index) => {
          return (
            <div
              key={index}
              className="flex justify-between align-middle border-b-1 border-gray-600"
            >
              <div className="flex py-2">
                <div className="w-[15%]">
                  <img width="400" src={val.Image} alt="" />
                </div>
                <div className="pl-3 my-auto">
                  <h1>{val.Name}</h1>
                  <p className="text-red-500">${val.Price}</p>
                </div>
              </div>
              <div className="flex align-middle my-auto ">
                <div className="">
                  <input
                    className="w-[20%] border-1 border-gray-500"
                    type="number"
                    name="Quantity"
                    value={val.Quantity}
                    min={1}
                    onChange={(e)=>onQuantity(e,val._id)}
                  />
                </div>
                <div>
                  <AiFillDelete
                    style={{ fontSize: 28, cursor: "pointer" }}
                    onClick={() => DeleteHandler(val._id)}
                  />
                </div>
              </div>
            </div>
          );
        })}

        <div className="w-[35%] mt-28 rounded-[5px] py-4 px-15 shadow-lg mb-12">
          <h1 className="text-2xl font-bold">CART TOTALS</h1>
          <div className="flex justify-between pt-3 border-b-1 border-gray-500 pb-1">
            <p>Subtotal</p>
            <p>${totalPrice}</p>
          </div>
          <div className="flex justify-between py-2">
            <p>Shipping Fee</p>
            <p>$12</p>
          </div>
          <div className="flex justify-between">
            <p className="font-bold">Total</p>
            <p className="font-bold">${totalPrice+12}</p>
          </div>
          <div className="flex justify-end mt-5 cursor-pointer">
            <button className="bg-black text-white py-3 px-10 cursor-pointer text-[13px]" onClick={onFormHandler}>
              PROCCED TO CHECKOUT
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartComponent;
