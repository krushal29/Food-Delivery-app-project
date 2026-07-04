import { useState } from "react";
import { backendurl } from "../../root";
import { useEffect } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import { useNavigate } from "react-router";
import { ToastContainer, toast } from "react-toastify";
import useCart from "../../hooks/useCart";

const DiscoverMenu = () => {
  const token = Cookies.get("Token");
  const navigate = useNavigate();
  const notifySuccess = (success) => toast.success(success);
  const { CartLength } = useCart(backendurl, token);

  const Categories = [
    "All",
    "Spaghetti",
    "Pizza",
    "Rice",
    "Noodles",
    "Chicken",
    "Drinks",
  ];

  const [Data, setData] = useState([]);
  const [category, setCategory] = useState("All");

  const categoryHandler = (val) => {
    setCategory(val);
  };

  const carthandler = async (product_id) => {
    try {
      const resp = await axios.post(
        `${backendurl}/order/addCart`,
        { product_id },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const result = resp.data;
      if (result.data) {
        await CartLength();
        return notifySuccess("Product added!!!");
      }
    } catch (e) {
      const error = e.response;
      if (error.status == 401) return navigate("/login");
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const resp = await axios.get(`${backendurl}/product/getproduct`);
        const result = resp.data;

        if (result.data) {
          setData(result.message);
        }
      } catch (e) {
        console.log(e.message);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const resp = await axios.get(
          `${backendurl}/product/FilterProduct/${category}`
        );
        const result = resp.data;
        if (result.data) {
          setData(result.message);
        }
      } catch (e) {
        console.log(e.message);
      }
    };
    fetchData();
  }, [category]);

  console.log("Data",Data);
  return (
    <div className="py-20 w-full flex justify-center">
      <div className="w-[85%]">
        <h1 className="text-4xl font-bold border-b-1 pb-1">
          Discover Our Menu
        </h1>
        <div className="flex pt-5">
          <div className="w-[35%]">
            <div className="pr-1">
              <h3 className="font-bold text-[1.3rem]">
                Explore Our Categories
              </h3>

              {Categories.map((val, index) => {
                return (
                  <p
                    key={index}
                    className={`${category==val?'bg-red-600 text-white':"text-black"} py-1.5 px-1.5 font-semibold border-b border-gray-500 cursor-pointer w-[250px]`}
                    onClick={() => categoryHandler(val)}
                  >
                    {val}
                  </p>
                );
              })}
            </div>
          </div>
          {Data.length==0?<p className="text-gray-500 text-2xl">Item not Available</p>:<div className="grid grid-cols-3 gap-6 flex-wrap ml-10">
            {Data.map((val, index) => {
              return (
                <div
                  key={index}
                  className="text-center w-[100%] h-auto px-2 py-5 border-1 border-gray-400"
                >
                  <div className="w-[100%]">
                    <img src={val.Image} className="w-[100%]" alt="" />
                  </div>
                  <div>
                    <h4 className="font-bold pt-2">{val.Name}</h4>
                    <div className="flex justify-between pt-3">
                      <p className="text-[1.2rem]">${val.Price}</p>
                      <button
                        className="bg-red-500 text-white px-2 py-2 rounded-[5px] cursor-pointer"
                        onClick={() => carthandler(val._id)}
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>}
         
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default DiscoverMenu;
