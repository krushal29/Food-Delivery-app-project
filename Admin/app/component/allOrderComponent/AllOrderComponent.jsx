import { useEffect, useState } from "react";
import { backendurl } from "../../root";
import axios from "axios";
import Cookies from "js-cookie";



const DeliveryStatus1 = [
  "Order Placed",
  "Packing",
  "Shipped",
  "Out for Delivery",
  "Delivered",
];

const AllOrderComponent = () => {
  const token = Cookies.get("Token");
  const [Data, setData] = useState([]);
  const [Status,setStatus]=useState("");

  
  
  const OnStatusHandler=async(e,id)=>{
    const Status=e.target.value;
    setStatus(Status);
    try{
      const result=await axios.post(`${backendurl}/order/UpdateDeliveryStatus`,{id,Status},{
        headers:{Authorization:`Bearer ${token}`}
      })
      console.log(result);
    }catch(e){
      console.log(e);
    }
  }

  useEffect(() => {
    const fetchData = async () => {
      try {
        const resp = await axios.get(`${backendurl}/order/getallOrderDetail`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const result = resp.data;
        if (result.data) {
          setData(result.message);
        }
      } catch (e) {
        console.log(e.message);
      }
    };
    fetchData();
  }, [Status]);

  return (
    <div className="w-[80%] p-10">
      <h1 className="text-2xl font-bold">All Orders</h1>
      <div className="w-full mt-3">
        <table className="w-auto border-collapse border border-gray-400 text-center scroll-auto">
          <thead>
            <tr>
              <th className="border border-gray-300">Customer</th>
              <th className="border border-gray-300">Telephone</th>
              <th className="border border-gray-300 w-[300px]">Shipping Address</th>
              <th className="border border-gray-300 w-[600px]">Product Name</th>
              <th className="border border-gray-300">Quantity</th>
              <th className="border border-gray-300">Items</th>
              <th className="border border-gray-300">Price</th>
              <th className="border border-gray-300">Payment Method</th>
              <th className="border border-gray-300">Payment</th>
              <th className="border border-gray-300">Date</th>
              <th className="border border-gray-300">Delivery Status</th>
            </tr>
          </thead>
          <tbody>
            {Data.map((val, index) => {
              return (
                <tr key={index}>
                  <td className="border border-gray-300">
                    {val.firstName}
                    {val.LastName}
                  </td>
                  <td className="border border-gray-300">{val.PhoneNumber}</td>
                  <td className="border border-gray-300 w-[300px]">
                    {val.address.Street} {val.address.City}, {val.address.State}
                    , {val.address.ZipCode}
                  </td>
                   <td className="border border-gray-300 flex-col w-[300px]">{val.Product_id.map((val,index)=>(<div key={index}>{index+1}) {val.Name}</div>))}</td>
                  <td className="border border-gray-300">{val.Product_id.map((val,index)=>(<div key={index}>{val.Quantity}</div>))}</td>
                  <td className="border border-gray-300">
                    {val.Product_id.length}
                  </td>
                  <td className="border border-gray-300">${val.Price}</td>
                  <td className="border border-gray-300">{val.PaymentMode}</td>
                  <td className="border border-gray-300">
                  Pending
                  </td>
                  <td className="border border-gray-300">{val.createdAt}</td>
                  <td className="border border-gray-300">
                    <select
                      name="DeliveryStatus"
                      value={val.DeliveryStatus}
                      id=""
                      onChange={(e)=>OnStatusHandler(e,val._id)}
                      className="border-1 border-gray-400 py-1 outline-none"
                    >
                      {DeliveryStatus1.map((val1, index) => {
                        return (
                          <option key={index} value={val1}>
                            {val1}
                          </option>
                        );
                      })}
                    </select>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AllOrderComponent;
