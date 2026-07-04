import { useEffect, useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import { backendurl } from "../../root";

const FeedBackComponent = () => {
  const token = Cookies.get("Token");
  const [Data, setData] = useState([]);
  useEffect(() => {
    const fetchData = async () => {
      const resp = await axios.get(`${backendurl}/feedback/getAllFeedback`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const result = resp.data;

      if (result.data) {
        setData(result.message);
      }
    };
    fetchData();
  }, []);
  return (
    <div className="w-[80%] p-10">
      <h1 className="text-2xl font-bold">All FeedBack</h1>
      <table className="w-full mt-3">
        <tr className="border-1 h-10 border-gray-500">
          <th className="border-1 border-gray-500">sr no.</th>
          <th className="border-1 border-gray-500">Name</th>
          <th className="border-1 border-gray-500">Rating</th>
          <th className="border-1 border-gray-500">Description</th>
          <th className="border-1 border-gray-500">Date</th>
        </tr>
        {Data.map((val, index) => (
          <tr key={index} className="border-1 h-10 border-gray-500 text-center">
            <td className="border-1 border-gray-500 px-2">{index + 1}</td>
            <td className="border-1 border-gray-500 px-2">{val.Name}</td>
            <td className="border-1 border-gray-500 px-2">{val.star}/5</td>
            <td className="w-2xl border-1 border-gray-500 px-2">
              {val.FeedBack}
            </td>
            <td className="w-[20%] border-1 border-gray-500 px-2">
              {val.createdAt}
            </td>
          </tr>
        ))}
      </table>
    </div>
  );
};

export default FeedBackComponent;
