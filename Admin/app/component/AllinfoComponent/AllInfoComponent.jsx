import { MdProductionQuantityLimits } from "react-icons/md";
import { MdOutlineFeedback } from "react-icons/md";
import { LuUsers } from "react-icons/lu";
import { useEffect, useState } from "react";
import axios from "axios";
import { backendurl } from "../../root";
import Cookies from "js-cookie";
import { useNavigate } from "react-router";

const AllInfoComponent = () => {
  const token = Cookies.get("Token");
  const navigate = useNavigate();
  const [TotalProduct, setTotalProduct] = useState(0);
  const [TotalOrder, setTotalOrder] = useState(0);
  const [TotalUser, setTotalUser] = useState(0);
  const [AvgFeedback, setAvgFeedback] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      const resp = await axios.get(`${backendurl}/order/getCountDetails`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const result = resp.data;
      if (result.data) {
        setTotalProduct(result.ProductCount);
        setTotalOrder(result.OrderCount);
        setTotalUser(result.userCount);
        setAvgFeedback(result.AvgFeedBack);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="w-full flex justify-center mt-3">
      <div className="flex w-[50%] justify-between">
        <div
          className="flex flex-col items-center justify-center text-center p-4 cursor-pointer border-1 rounded-2xl"  
          onClick={() => navigate("/List")}
        >
            <MdProductionQuantityLimits style={{ fontSize: 50 }} />
          <p>{TotalProduct}</p>
          <p>Total Products</p>
        </div>

        <div className="flex flex-col items-center justify-center text-center p-4 cursor-pointer border-1 rounded-2xl" onClick={() => navigate("/order")}>
          <MdProductionQuantityLimits style={{ fontSize: 50 }} />
          <p>{TotalOrder}</p>
          <p>Total Order</p>
        </div>
        <div className="flex flex-col items-center justify-center text-center p-4 cursor-pointer border-1 rounded-2xl" onClick={() => navigate("/AllUser")}>
          <LuUsers style={{ fontSize: 50 }} />
          <p>{TotalUser}</p>
          <p>Total User</p>
        </div>

        <div className="flex flex-col items-center justify-center text-center p-4 cursor-pointer border-1 rounded-2xl" onClick={() => navigate("/adminfeedback")}>
          <MdOutlineFeedback  style={{ fontSize: 50 }}/>
          <p>{AvgFeedback?.toPrecision(3)}/5</p>
          <p>Avgerage Feedback Rating</p>
        </div>
      </div>
    </div>
  );
};

export default AllInfoComponent;
