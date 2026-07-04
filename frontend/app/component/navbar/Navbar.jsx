import { GoPerson } from "react-icons/go";
import { FiShoppingCart } from "react-icons/fi";
import { NavLink, useNavigate } from "react-router";
import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { backendurl } from "../../root";
import axios from "axios";
import useCart from "../../hooks/useCart";

const Navbar = () => {
  const token = Cookies.get("Token");
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(false);
  const { TotalCart, getCartData } = useCart(backendurl, token);

  useEffect(() => {
    const isLogin = sessionStorage.getItem("isLogin") === "true";
    setIsLogin(isLogin);
    // if (isLogin) {
    //   const intervalId = setInterval(async () => {
    //     await getCartData();
    //   }, 1000);

    //   return () => clearInterval(intervalId);
    // }
  }, [isLogin, navigate]);

  const logoutHandler = async () => {
    try {
      console.log("hello1"+token);
      const resp = await axios.get(`${backendurl}/user/logout`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      console.log("hello2");
      const result = resp.data;
      console.log("result"+result);

      if (result.data) {
        sessionStorage.removeItem("isLogin");
        sessionStorage.removeItem("role");
        Cookies.remove("Token");
        setIsLogin(false);
        navigate("/");
      }
    } catch (e) {
      console.log(e.message);
    }
  };

  return (
    <div className="w-full flex-row justify-items-center py-2 bg-white">
      <div className="w-[85%] flex justify-between p-2.5">
        <div className="align-middle text-center">
          <h1
            className="text-4xl font-semibold cursor-pointer overflow-y-hidden"
            onClick={() => navigate("/")}
          >
            FoodSpot
          </h1>
        </div>
        <div className="w-3xl rounded-3xl border-2 border-red-800 flex align-middle items-center pl-4">
          <input
            type="text"
            placeholder="Search for products..."
            className="w-full outline-none"
          />
          <label
            htmlFor=""
            className="h-full bg-red-600 pt-1.5 px-3 rounded-br-2xl rounded-tr-2xl font-bold cursor-pointer"
          >
            Search
          </label>
        </div>
        <div className="flex w-[8%] items-center justify-center gap-4">
          <ul className="flex">
            <li className="relative group">
              <GoPerson className="size-7 cursor-pointer" />
              <div className="shadow-2xl absolute">
                <ul className="hidden group-hover:block w-[150px] px-5 py-5 bg-white">
                  {!isLogin && (
                    <li className="cursor-pointer">
                      <NavLink to="/login">Login/Sign Up</NavLink>
                    </li>
                  )}

                  {isLogin && (
                    <>
                      <li className="cursor-pointer">
                        <NavLink to="/Profile">Profile</NavLink>
                      </li>
                      <li className="pt-2 cursor-pointer">
                        <NavLink to="/orders">Order</NavLink>
                      </li>
                      <li
                        className="pt-2 cursor-pointer"
                        onClick={logoutHandler}
                      >
                        Logout
                      </li>
                    </>
                  )}
                </ul>
              </div>
            </li>
            <li className="pl-5">
              <NavLink to="/cart">
                <FiShoppingCart className="size-7 cursor-pointer absolute" />
                <p className="relative bottom-2 left-5 bg-red-500 rounded-full w-[20px] text-center text-white">
                  {TotalCart}
                </p>
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
