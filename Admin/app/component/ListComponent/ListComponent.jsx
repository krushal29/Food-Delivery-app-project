import { useEffect, useState } from "react";
import { RiDeleteBin2Fill } from "react-icons/ri";
import axios from "axios";
import { backendurl } from "../../root";
import Cookies from "js-cookie";
import { MdEdit } from "react-icons/md";
import EditProduct from "./EditProduct";

const ListComponent = () => {
  const [Data, setData] = useState([]);
  const token = Cookies.get("Token");
  const [showEditProduct, setshowEditProduct] = useState(false);
  const [ProductDetail,setProductDetail]=useState({});

  const getProduct = async () => {
    try {
      const resp = await axios.get(`${backendurl}/product/getproduct`);
      const result = resp.data;
      if (result.data) {
        setData(result.message);
      }
    } catch (e) {
      console.log(e);
    }
  };

  const deleteHandler = async (product_id) => {
    try {
      const resp = await axios.post(
        `${backendurl}/product/deleteProduct`,
        { product_id },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const result = resp.data;
      if (result.data) {
        await getProduct();
      }
    } catch (e) {
      console.log(e.message);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        await getProduct();
      } catch (error) {
        console.error(error.message);
      }
    };
    fetchData();
  }, []);

  const EditProductDetails = (product) => {
    setshowEditProduct(true);
    setProductDetail(product);
  };

  const OnClose=()=>{
        setshowEditProduct(false);
        getProduct();
  }
  return (
    <div className="w-[80%]  p-10">
      <h1 className="font-bold text-2xl">Product List</h1>
      <div className="mt-10">
        <table>
          <tr className="border-b-1 h-10 border-gray-500">
            <th>Image</th>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Action</th>
          </tr>
          {Data.map((val, index) => {
            return (
              <tr
                key={index}
                className="text-center border-b-1 h-28 border-gray-500"
              >
                <td className=" w-[8%]">
                  <img className="w-[100%]" src={val.Image} alt="" />
                </td>
                <td>{val.Name}</td>
                <td>{val.Category}</td>
                <td>$ {val.Price}</td>
                <td className="">
                  <div className="flex justify-center items-center">
                    <RiDeleteBin2Fill
                      onClick={() => deleteHandler(val._id)}
                      style={{
                        fontSize: 30,
                        cursor: "pointer",
                      }}
                    />
                    <MdEdit
                      style={{ fontSize: 30, marginLeft: 8, cursor: "pointer" }}
                      onClick={()=>EditProductDetails(val)}
                    />
                  </div>
                </td>
              </tr>
            );
          })}
        </table>
      </div>
      {showEditProduct && (
        <div className="fixed inset-0 backdrop-blur-sm flex justify-center">
          <EditProduct token={token} Product={ProductDetail} OnClose={OnClose}/>
        </div>
      )}
    </div>
  );
};

export default ListComponent;
