import axios from "axios";
import { useState } from "react";
import { backendurl } from "../../root";
import { NavLink, useNavigate } from "react-router";
import Cookies from "js-cookie";
import ClipLoader from "react-spinners/ClipLoader";
import { ToastContainer, toast } from "react-toastify";
import SendEmailLink from "../forgotPassword/SendEmailLink";

const LoginComponent = () => {
  const [showForgotBox, setShowForgotBox] = useState(false);
  const navigate = useNavigate();
  const notify = (e) => toast.error(e);
  const notifySuccess = (Success) => toast.success(Success);
  const [loading, setLoading] = useState(false);
  const [sendPasswordLoading, setSendPasswordLoading] = useState(false);
  const [File, setFile] = useState({
    Email: "",
    Password: "",
  });


  const onChanges = (e) => {
    const { value, name } = e.target;
    setFile({ ...File, [name]: value });
  };

  const formHandler = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const resp = await axios.post(`${backendurl}/user/login`, File);
      const result = resp.data;
      console.log(result);
      if(result.role=="admin"){
        return notify("User not Found");
      }
     else if (result.data) {
        const token = result.token;
        const role = result.role;
        Cookies.set("Token", token);
        sessionStorage.setItem("isLogin", true);
        sessionStorage.setItem("role", role);
        navigate("/");
        setLoading(false);
        return;
      }
    } catch (e) {
      console.log(e.response);
      setLoading(false);
      const error = e.response;
      if (error.status == 400) return notify(error.data.message);
      else if (error.status == 404) return notify(error.data.message);
      else if (error.status == 401) return notify(error.data.message);
    } finally {
      setLoading(false);
    }
  };

  const ForgotHandler = async () => {
    setShowForgotBox(true);
  };

  const onClose = () => {
    setShowForgotBox(false);
  };
  const onSend = async (email) => {
    setSendPasswordLoading(true);
    try {
      const fetchData = await axios.post(`${backendurl}/user/sendForgotLink`, {
        email,
      });
      const result = fetchData.data;
      if (result.data) {
        setShowForgotBox(false);
        setSendPasswordLoading(false);
        return notifySuccess("Reset link sent successfully to your email.");
      } else {
        return notify("Failed to send reset link. Try again.");
      }
    } catch (e) {
      setSendPasswordLoading(false);
      console.log(e);
    } finally {
      setSendPasswordLoading(false);
    }
  };
  return (
    <div className=" w-full flex justify-center h-[80vh] items-center">
      <div className="w-[25%] px-3 py-2">
        <h1 className="text-center text-3xl text-gray-600">Login</h1>
        <div>
          <input
            type="email"
            placeholder="Email"
            className="w-full border-2 mt-4 outline-none border-gray-200 pl-3 py-1 rounded-[5px] inset-shadow-2xs"
            value={File.Email}
            name="Email"
            onChange={onChanges}
          />
        </div>
        <div>
          <input
            type="password"
            placeholder="Password"
            className="w-full border-2 mt-4 outline-none border-gray-200 pl-3 py-1 rounded-[5px] inset-shadow-2xs"
            name="Password"
            onChange={onChanges}
            value={File.Password}
          />
        </div>
        <div className="mt-2 flex justify-between">
          <p className="cursor-pointer text-gray-600" onClick={ForgotHandler}>
            Forgot Password
          </p>
          <p className="cursor-pointer text-gray-600">
            <NavLink to="/signup">Create account</NavLink>
          </p>
        </div>
        <div className="align-middle text-center mt-7">
          <button
            className="bg-black text-white px-10 py-1.5 cursor-pointer w-[40%]"
            onClick={formHandler}
          >
            {loading ? (
              <ClipLoader
                color="white"
                loading={loading}
                size={20}
                speedMultiplier={1}
                aria-label="Loading Spinner"
                data-testid="loader"
              />
            ) : (
              "Sign in"
            )}
          </button>
        </div>
      </div>
      {showForgotBox && (
        <div className="fixed inset-0 backdrop-blur-sm flex justify-center items-center">
          <SendEmailLink
            onClose={onClose}
            onSend={onSend}
            sendPasswordLoading={sendPasswordLoading}
          />
        </div>
      )}
      <ToastContainer />
    </div>
  );
};

export default LoginComponent;
