import { IoMdAddCircleOutline } from "react-icons/io";
import { MdFormatListBulletedAdd } from "react-icons/md";
import { MdAddShoppingCart } from "react-icons/md";
import { RiFeedbackFill } from "react-icons/ri";
import { FaRegCircleUser } from "react-icons/fa6";
import { IoIosLogOut } from "react-icons/io";
import { PiMapPinAreaBold } from "react-icons/pi";
import { useLocation, useNavigate } from "react-router";
import Cookies from "js-cookie";
import { backendurl } from "../../root";
import axios from "axios";
import { FaHome } from "react-icons/fa";

const Navbar = () => {
  const loacation = useLocation();
  const navigate = useNavigate();
  const token = Cookies.get("Token");

  const logoutHandler = async () => {
    try {
      const resp = await axios.get(`${backendurl}/user/logout`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      console.log(resp);
      const result = resp.data;
      if (result.data) {
        sessionStorage.removeItem("isLogin");
        sessionStorage.removeItem("role");
        Cookies.remove("Token");
        navigate("/adminLogin");
      }
    } catch (e) {
      console.log(e.message);
    }
  };
  return (
    <div className="h-[100vh] border-r-1 border-gray-300 ">
      <h1 className="text-3xl font-bold text-center pt-8">FoodSpot</h1>
      <div className="flex justify-center pt-10">
        <ul>
          <li
            className={`flex cursor-pointer ${loacation.pathname == "/AllInfo" ? "bg-red-400" : "bg-white"
              } px-18 py-3 rounded-2xl border-b-1 border-gray-600`}
            onClick={() => navigate("/AllInfo")}
          >
            <FaHome style={{ fontSize: 27 }} />
            <span className="pl-2 my-auto">Home</span>
          </li>
          <li
            className={`flex cursor-pointer mt-2 ${loacation.pathname == "/addProduct" ? "bg-red-400" : "bg-white"
              } px-18 py-3 rounded-2xl border-b-1 border-gray-600`}
            onClick={() => navigate("/addProduct")}
          >
            <IoMdAddCircleOutline style={{ fontSize: 27 }} />
            <span className="pl-2 my-auto">Add Product</span>
          </li>
          <li
            className={`flex cursor-pointer mt-2 ${loacation.pathname == "/List" ? "bg-red-400" : "bg-white"
              } px-18 py-3 rounded-2xl border-b-1 border-gray-600`}
            onClick={() => navigate("/List")}
          >
            <MdFormatListBulletedAdd style={{ fontSize: 27 }} />
            <span className="pl-2 my-auto">List Products</span>
          </li>
          <li
            className={`flex cursor-pointer mt-2 ${loacation.pathname == "/order" ? "bg-red-400" : "bg-white"
              }  px-18 py-3 rounded-2xl border-b-1 border-gray-600`}
            onClick={() => navigate("/order")}
          >
            <MdAddShoppingCart style={{ fontSize: 27 }} />{" "}
            <span className="pl-2 my-auto">Orders</span>
          </li>

          <li
            className={`flex cursor-pointer mt-2 ${loacation.pathname == "/adminfeedback" ? "bg-red-400" : "bg-white"
              }  px-18 py-3 rounded-2xl border-b-1 border-gray-600`}
            onClick={() => navigate("/adminfeedback")}
          >
            <RiFeedbackFill style={{ fontSize: 27 }} />
            <span className="pl-2 my-auto">Feedback</span>
          </li>

          <li
            className={`flex cursor-pointer mt-2 ${loacation.pathname == "/AllUser" ? "bg-red-400" : "bg-white"
              }  px-18 py-3 rounded-2xl border-b-1 border-gray-600`}
            onClick={() => navigate("/AllUser")}
          >
            <FaRegCircleUser style={{ fontSize: 27 }} />
            <span className="pl-2 my-auto">All User</span>
          </li>

          <li
            className={`flex cursor-pointer mt-2 ${loacation.pathname == "/AddCity" ? "bg-red-400" : "bg-white"
              } px-18 py-3 rounded-2xl border-b-1 border-gray-600`}
            onClick={() => navigate("/AddCity")}
          >
            <PiMapPinAreaBold style={{ fontSize: 27 }} />
            <span className="pl-2 my-auto">Add City</span>
          </li>


          <li
            className={`flex cursor-pointer mt-2 bg-white px-18 py-3 rounded-2xl border-b-1 border-gray-600`}
            onClick={logoutHandler}
          >
            <IoIosLogOut style={{ fontSize: 27 }} />
            <span className="pl-2 my-auto">Logout</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
