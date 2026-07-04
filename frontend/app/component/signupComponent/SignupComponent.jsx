import { useEffect, useState } from "react";
import axios from "axios";
import { backendurl } from "../../root";
import { useNavigate } from "react-router";
import Cookies from "js-cookie";
import ClipLoader from "react-spinners/ClipLoader";
import { ToastContainer, toast } from "react-toastify";

const SignupComponent = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [OTPLoading, setOTPLoading] = useState(false);
  const [showOTPTag, setShowOTPtag] = useState(false);
  const [timer, setTimer] = useState(60);

  const notify = (err) => toast.error(err);
  const notifySuccess = (Success) => toast.success(Success);

  const [File, setFile] = useState({
    UserName: "",
    UserEmail: "",
    Password: "",
    OTP: "",
  });

  const onChanges = (e) => {
    const { name, value } = e.target;
    setFile({ ...File, [name]: value });
  };
  const OTPHandler = async () => {
    try {
      setOTPLoading(true);
      const resp = await axios.post(`${backendurl}/user/sendOTP`, {
        Email: File.UserEmail,
      });
      const result = resp.data;
      if (result.data) {
        setFile({ ...File, OTP: "" });
        setShowOTPtag(true);
        setOTPLoading(false);
        return notifySuccess(result.resopnse.message);
      } else {
        setOTPLoading(false);
        return notify(result.message);
      }
    } catch (e) {
      setOTPLoading(false);
      const error = e.response;
      if (error.status == 400) {
        return notify(error.data.message);
      }
    } finally {
      setOTPLoading(false);
    }
  };
  
  useEffect(() => {
    if (showOTPTag) {
      let time = 60;
      setTimer(time);
      const inteval = setInterval(async () => {
        time -= 1;
        setTimer(time);

        if (time === 0) {
          setFile({ ...File, OTP: "" });
          clearInterval(inteval);
          setShowOTPtag(false);
          setTimer(60);
        }
      }, 1000);
      return () => clearInterval(inteval);
    }
  }, [showOTPTag]);

  const formhandler = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
        const resp = await axios.post(`${backendurl}/user/signup`, File);

        const result = resp.data;
        if (result.data) {
          const Token = result.token;
          const role = result.role;
          Cookies.set("Token", Token, { expires: 1 });
          sessionStorage.setItem("isLogin", true);
          sessionStorage.setItem("role", role);

          const SendMessage = await axios.get(
            `${backendurl}/user/LoginMessage`,
            {
              headers: {
                Authorization: `Bearer ${Token}`,
              },
            }
          );
          if (SendMessage.data.message.data) {
            setLoading(false);
            navigate("/");
          }
          return;
        }
    } catch (e) {
      setLoading(false);
      const error = e.response;
      if (error.status == 400) return notify(error.data.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className=" w-full flex justify-center h-[80vh] items-center">
      <div className="w-[25%] px-3 py-2">
        <h1 className="text-center text-3xl text-gray-600">Sign Up</h1>
        <div>
          <input
            type="text"
            placeholder="Name"
            value={File.UserName}
            name="UserName"
            onChange={onChanges}
            className="w-full border-2 mt-4 outline-none border-gray-200 pl-3 py-1 rounded-[5px] inset-shadow-2xs"
          />
        </div>
        <div>
          <input
            type="email"
            placeholder="Email"
            value={File.UserEmail}
            name="UserEmail"
            onChange={onChanges}
            className="w-full border-2 mt-4 outline-none border-gray-200 pl-3 py-1 rounded-[5px] inset-shadow-2xs"
          />
          <button
            className="mt-2 text-red-500 cursor-pointer"
            onClick={OTPHandler}
          >
            Send OTP{OTPLoading && <ClipLoader size="15" />}
          </button>
          {showOTPTag && (
            <>
              <input
                type="text"
                placeholder="Enter a OTP"
                className="w-full border-2 mt-4 outline-none border-gray-200 pl-3 py-1 rounded-[5px] inset-shadow-2xs"
                value={File.OTP}
                name="OTP"
                onChange={onChanges}
                maxLength={6}
              />
              <p className="text-red-500 pt-1">
                00:{timer < 10 ? "0" + timer : timer}
              </p>
            </>
          )}
        </div>
        <div>
          <input
            type="password"
            placeholder="Password"
            value={File.Password}
            name="Password"
            onChange={onChanges}
            className="w-full border-2 mt-4 outline-none border-gray-200 pl-3 py-1 rounded-[5px] inset-shadow-2xs"
          />
        </div>
        <div className="mt-2 flex justify-between">
          <p className="cursor-pointer text-gray-600">Forgot Password</p>
          <p
            className="cursor-pointer text-gray-600"
            onClick={() => navigate("/login")}
          >
            Login Here
          </p>
        </div>
        <div className="align-middle text-center mt-7">
          <button
            className="bg-black text-white px-10 py-1.5 cursor-pointer w-[40%]"
            onClick={formhandler}
          >
            {loading ? (
              <ClipLoader size={18} loading={loading} color="white" />
            ) : (
              "Sign Up"
            )}
          </button>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default SignupComponent;
