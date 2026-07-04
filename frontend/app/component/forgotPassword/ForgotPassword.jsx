import { useState } from "react";
import axios from "axios";
import { backendurl } from "../../root";
import { useLocation, useNavigate } from "react-router";

const ForgotPassword = () => {
  const location = useLocation();
  const decodeEmail = decodeURIComponent(location.search).split("?");
  const navigate=useNavigate();

  const [FormData, setFormData] = useState({
    email: decodeEmail[1],
    password: "",
    confirmPassword: "",
  });

  const OnChangeData = (e) => {
    const { name, value } = e.target;
    setFormData({ ...FormData, [name]: value });
  };

  const FormHandler = async () => {
    try {
      const fetchData = await axios.post(`${backendurl}/user/forgotPassword`, {
        FormData,
      });
      console.log(fetchData);
      const result=fetchData.data;
      if(result.data){
        navigate('/login');
      }
    } catch (e) {
      console.log(e);
    }
  };
  return (
    <div className=" flex justify-center h-[70vh] items-center">
      <div className=" w-[25%] px-3 py-2">
        <h1 className="text-center text-3xl text-gray-600">
          Reset your Password
        </h1>
        <div>
          <input
            type="password"
            placeholder="New Password"
            className="w-full border-2 mt-4 outline-none border-gray-200 pl-3 py-1 rounded-[5px] inset-shadow-2xs"
            value={FormData.password}
            name="password"
            onChange={OnChangeData}
            required
          />
        </div>

        <div>
          <input
            type="password"
            placeholder="confirm password"
            className="w-full border-2 mt-4 outline-none border-gray-200 pl-3 py-1 rounded-[5px] inset-shadow-2xs"
            value={FormData.confirmPassword}
            name="confirmPassword"
            onChange={OnChangeData}
            required
          />
        </div>

        <div className="align-middle text-center mt-7">
          <button
            className="bg-black text-white px-10 py-1.5 cursor-pointer w-[40%]"
            onClick={FormHandler}
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
