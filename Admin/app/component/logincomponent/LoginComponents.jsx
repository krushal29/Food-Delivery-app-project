import { useState } from "react";
import { backendurl } from "../../root";
import axios from "axios";
import { useNavigate } from "react-router";
import Cookies from "js-cookie";
import ClipLoader from "react-spinners/ClipLoader";

const LoginComponents = () => {
  const navigate = useNavigate();
  const [loading,setLoading]=useState(false);
  const [File, setFile] = useState({
    Email: "",
    Password: "",
  });
  const [ErrorEmail, setErrorEmail] = useState(false);
  const [ErrorPassword, setErrorPassword] = useState(false);

  const onChanges = (e) => {
    const { name, value } = e.target;
    setFile({ ...File, [name]: value });
  };

  const onSubmitHandler = async () => {
    setErrorEmail(false);
    // console.log("Click");
    setErrorPassword(false);
    setLoading(true);
    if (File.Email == ""){
      setLoading(false);
      setErrorEmail(true);
    } 
    else if (File.Password == ""){
      setLoading(false);
      setErrorPassword(true);
    } 
    else {
      try {
        const data = await axios.post(`${backendurl}/user/login`, File);

        if (data.status == 200) {
          const Token = data.data.token;
          const role = data.data.role;
          // console.log(Token,role);
          Cookies.set("Token", Token, { expires: 1 });
          sessionStorage.setItem("isLogin", true);
          sessionStorage.setItem("role", role);
          navigate("/AllInfo");
          setLoading(false);
        }
      } catch (e) {
        setLoading(false);
        if (e.response.data) {
          alert(e.response.data.message);
        }
      }finally{
        setLoading(false);
      }
    }
  };

  console.log(File);
  return (
    <div className="w-full flex justify-center h-[100vh]">
      <div className="w-[37%] my-auto shadow-xl">
        <div className="py-10 px-10">
          <h1 className="text-2xl font-bold text-center">Admin Panel</h1>
          <div className="flex-col pt-3">
            <p>Email Address</p>
            <input
              className="w-full border-1 rounded-[5px] border-gray-400 py-1 mt-1 pl-2 outline-none"
              type="text"
              name="Email"
              value={File.Email}
              onChange={onChanges}
              placeholder="Enter email"
            />
            {ErrorEmail && (
              <p className="text-red-700 mt-1">Please Fill this Field*</p>
            )}
          </div>
          <div className="pt-2">
            <p>Password</p>
            <input
              type="password"
              className="w-full border-1 rounded-[5px] border-gray-400 py-1 mt-1 pl-2 outline-none"
              value={File.Password}
              name="Password"
              onChange={onChanges}
              placeholder="Enter Password"
            />
            {ErrorPassword && (
              <p className="text-red-700 mt-1">Please Fill this Field*</p>
            )}
          </div>
          <div className="mt-5">
            <button
              type="submit"
              className="bg-black w-full text-white py-2 rounded-[5px] cursor-pointer"
              onClick={onSubmitHandler}
            >
              {loading? <ClipLoader size={19} color="white" loading={loading}/>:"Login"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginComponents;
