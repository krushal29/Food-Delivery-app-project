import { FaShippingFast } from "react-icons/fa";
import { RiTelegram2Line } from "react-icons/ri";
import { BsHeadset } from "react-icons/bs";
import { IoMdCard } from "react-icons/io";



const OurServices = () => {
  return (
    <div className="w-full flex justify-center mt-3">
      <div className="max-w-[85%] w-full">
        <div className="shadow-2xl  rounded-2xl flex flex-wrap justify-between py-4 px-6">
          <div className="flex align-middle sm:w-auto">
            <div className="pr-3">
              <FaShippingFast style={{fontSize:40,color:"red"}}/>
            </div>
            <div>
              <h3 className="font-semibold text-[1.2rem]">Free Shipping</h3>
              <p className="text-gray-500">Free shipping on order</p>
            </div>
          </div>
          <div className="flex align-middle">
            <div className="pr-3">
              <RiTelegram2Line style={{fontSize:40,color:"red"}}/>
            </div>
            <div>
              <h3 className="font-semibold text-[1.2rem]">Worldwide Delivery</h3>
              <p className="text-gray-500">We deliver to all countries</p>
            </div>
          </div>
          <div className="flex align-middle">
            <div className="pr-3">
              <BsHeadset style={{fontSize:40,color:"red"}}/>
            </div>
            <div>
              <h3 className="font-semibold text-[1.2rem]">24/7 Support</h3>
              <p className="text-gray-500">Full support on process</p>
            </div>
          </div>
          <div className="flex align-middle">
            <div className="pr-3">
              <IoMdCard style={{fontSize:40,color:"red"}}/>
            </div>
            <div>
              <h3 className="font-semibold text-[1.2rem]">Secure Payment</h3>
              <p className="text-gray-500">Your payment is secure</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurServices;
