import { FaFacebook } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa6";
import { FaYoutube } from "react-icons/fa6";

const Footer = () => {
  return (
    <div className=" w-full flex justify-center py-6">
      <div className=" w-[85%] flex justify-between">
        <div className="">
          <div className="">
            <h3 className="text-2xl font-bold">FoodSpot</h3>
            <div className="flex pt-1.5 w-[40%] justify-between">
              <FaFacebook style={{fontSize:25,cursor:"pointer"}}/>
              <FaInstagram style={{fontSize:25,cursor:"pointer"}} />
              <FaYoutube style={{fontSize:25,cursor:"pointer"}}/>
            </div>
          </div>
          <div className="pt-5">
          © 2025 Krushal.All rights reserved
          </div>
        </div>
        <div>
          <ul className="flex gap-4">
            <li>Home</li>
            <li>Services</li>
            <li>About Us</li>
            <li>Privacy policy</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Footer;
