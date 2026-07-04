import { useEffect, useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import { backendurl } from "../../root";
import { MdDeleteForever } from "react-icons/md";
import { MdEdit } from "react-icons/md";
import EditUser from "./EditUser";

const AlluserComponent = () => {
  const token = Cookies.get("Token");
  const [user, setUser] = useState([]);
  const [showEditModel, setShowEditModel] = useState(false);
  const [userDetail, setuserDetail] = useState({});

  const fetchData = async () => {
    const resp = await axios.get(`${backendurl}/user/getAlluser`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    const result = resp.data;
    console.log(result);
    if (result.data) {
      setUser(result.message);
    }
  };

  
  const deleteHandler = async (id) => {
    try {
      const resp = await axios.post(
        `${backendurl}/user/deleteUser`,
        { user_id: id },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      console.log(resp);
      const result = resp.data;
      if (result.data) {
        await fetchData();
      }
    } catch (e) {
      console.log(e);
    }
  };
  
  const editHandler = async (user) => {
    setShowEditModel(true);
    setuserDetail(user);
  };
  
  const onClose = () => {
    setShowEditModel(false);
    fetchData();
  };
  useEffect(() => {
    fetchData();
  }, []);
  return (
    <div className="w-[80%] p-10">
      <h1 className="text-2xl font-bold">All Users</h1>
      <table className="w-full mt-3">
        <tr className="border-b-1 h-10 border-gray-500">
          <th className="border-1 border-gray-500">sr no.</th>
          <th className="border-1 border-gray-500">Name</th>
          <th className="border-1 border-gray-500">Email</th>
          <th className="border-1 border-gray-500">role</th>
          <th className="border-1 border-gray-500">Action</th>
        </tr>
        {user.map((val, index) => (
          <tr key={index} className="text-center h-10">
            <td className="border-1 border-gray-500">{index + 1}</td>
            <td className="border-1 border-gray-500">{val.Name}</td>
            <td className="border-1 border-gray-500 w-[50%]">{val.email}</td>
            <td
              className={`border-1 border-gray-500 text-white ${
                val.role == "admin" ? " bg-green-700" : " bg-red-700"
              }`}
            >
              {val.role}
            </td>
            <td className="border-1 border-gray-500">
              <div className="flex justify-center items-center h-full">
                <MdDeleteForever
                  style={{ fontSize: 30, cursor: "pointer" }}
                  onClick={() => deleteHandler(val._id)}
                />
                <MdEdit
                  style={{ marginLeft: 10, fontSize: 30, cursor: "pointer" }}
                  onClick={() => editHandler(val)}
                />
              </div>
            </td>
          </tr>
        ))}
      </table>
      {/* show box */}
      {showEditModel && (
        <div className="fixed inset-0 backdrop-blur-sm flex justify-center items-center ">
          <EditUser token={token} onClose={onClose} user={userDetail} />
        </div>
      )}
    </div>
  );
};

export default AlluserComponent;
