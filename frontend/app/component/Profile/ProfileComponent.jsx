import { FaWallet } from "react-icons/fa";
import { VscAccount } from "react-icons/vsc";
import { MdAccountBalanceWallet } from "react-icons/md";
import { useEffect, useState } from "react";
import EditMobile from "./EditMobile";
import EditEmailId from "./EditEmailId";
import EditAllInformation from "./EditAllInformation";
import axios from "axios";
import { backendurl } from "../../root";
import Cookies from 'js-cookie'
import OTPEnterPopup from "./OTPEnterPopup";

const ProfileComponent = () => {
  const token = Cookies.get("Token");
  const [showEditMobile, setShowEditMobile] = useState(false);
  const [showEditEmail, setShowEditEmail] = useState(false);
  const [showEditAll, setShowEditAll] = useState(false);
  const [ShowOTP, setShowOTP] = useState(false)
  const [ProfileDetail, setProfileDetail] = useState([]);
  const [Email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [AllDetail, setAllDetail] = useState({
    name: "",
    Email: "",
    Phone: "",
    gender: "",
  });

    const [OTP, setOTP] = useState({
    0: null,
    1: null,
    2: null,
    3: null,
    4: null,
    5: null
  })

  
  const onChangeHandleOTP = (e) => {
    const { name, value } = e.target;
    // let index=parseInt(name)
    setOTP({ ...OTP, [name]: value })
  }


  const onChange = (e) => {
    const { name, value } = e.target;
    setAllDetail({ ...AllDetail, [name]: value });
  };


  const EditAllInformationHandler = () => {
    setShowEditAll(true);
  };

  const EditMobileHandler = () => {
    setShowEditMobile(true);
  };

  const EditEmailHandler = () => {
    setShowEditEmail(true);
  };

  const onMobileClose = () => {
    setShowEditMobile(false);
  };

  const onEmailClose = () => {
    setShowEditEmail(false);
  };

  const onAllDetailsClose = () => {
    setShowEditAll(false);
  };

  const showOTPBox = () => {
    console.log("hello");
    setShowEditEmail(false);
    setShowOTP(true);
  }


  const OnEditEmail = async () => {
    try {
      const UpdateEmail = await axios.post(
        `${backendurl}/user/EmailEdit`,
        { Email },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const result = UpdateEmail.data;
      if (result.data) {
        setShowEditEmail(false);
        setShowOTP(true)
      }
    } catch (e) {
      console.log("error during Edit Email");
    }
  };

  const OnEditPhone = async () => {
    try {
      const UpdatePhoneNumber = await axios.post(
        `${backendurl}/user/PhoneEdit`,
        { phone },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const result = UpdatePhoneNumber.data;
      if (result.data) {
        setShowEditMobile(false)
      }
    } catch (e) {
      console.log("error during Edit Phone Number");
    }
  };


  const OnOTPVerify = async () => {
    try {
      const OTPVerify = await axios.post(`${backendurl}/user/verifyEmail`, { OTP: OTP[0] + OTP[1] + OTP[2] + OTP[3] + OTP[4] + OTP[5],Email:AllDetail.Email }, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const result=OTPVerify.data;
      if(result.data){
        setShowOTP(false)
      }
      else{
        alert(result.message)
      }
    } catch (e) {
      console.log(e);
    }
  }



  const OnEditAllDetail = async () => {
    try {
      const UpdateAllDetails = await axios.post(
        `${backendurl}/user/EditAllDetails`,
        { AllDetail },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const result = UpdateAllDetails.data;
      if (result.data) {
        setShowEditAll(false);
      }
    } catch (e) {
      console.log("error during Edit All Details");
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      const data = await axios.get(`${backendurl}/user/LoginDetail`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const result = data.data;
      if (result.data) {
        setProfileDetail(result.message);
        setEmail(result.message.Email);
        setPhone(result.message.Phone);
        setAllDetail({ ...AllDetail, Email: result.message.Email, name: result.message.Name, Phone: result.message.Phone, gender: result.message.Gender });
      }
    };
    fetchData();
  }, [showEditEmail, showEditMobile, showEditAll]);


  console.log("ShowOTP",ShowOTP);
  return (
    <div className=" py-5 w-full flex justify-center">
      <div className="w-[85%] flex justify-between">
        <div className="w-[50%]">
          <div className=" w-[37%] flex align-middle items-center">
            <img className="w-[29%]" src="../../Profile.png" alt="" />
            <h2 className="ml-2 font-bold">{ProfileDetail.Name}</h2>
          </div>
          <div className="pt-8">
            <div className="flex items-center">
              <div>
                <FaWallet style={{ fontSize: 32 }} />
              </div>
              <p className="pl-2">My Order</p>
            </div>

            <div className="pt-6">
              <div className="flex items-center">
                <div>
                  <VscAccount style={{ fontSize: 32 }} />
                </div>
                <p className="pl-2">Account Settings</p>
              </div>
              <div className="pt-2">
                <p>Profile information</p>
                <p>Manage Addresses</p>
              </div>
            </div>

            <div className="pt-6">
              <div className="flex items-center">
                <div>
                  <MdAccountBalanceWallet style={{ fontSize: 32 }} />
                </div>
                <p className="pl-2">Payments</p>
              </div>
              <div className="pl-2">
                <p>Saved Cards</p>
              </div>
            </div>
          </div>
        </div>

        <div className=" w-[50%]">
          <h2 className="text-2xl font-bold">
            {"Personal Information".toUpperCase()}{" "}
            <span
              className="text-blue-600 font-bold cursor-pointer"
              onClick={EditAllInformationHandler}
            >
              EDIT
            </span>
          </h2>
          <div className="pt-5 flex flex-col">
            <label htmlFor="" className="font-bold">
              First Name
            </label>
            <input
              type="text"
              className="border-1 outline-none w-[60%] py-1 px-2 mt-1 rounded-[5px]"
              placeholder="Name"
              value={ProfileDetail.Name}
            />
          </div>
          <div className="items-center flex pt-2">
            <label htmlFor="" className="font-bold pr-3">
              your Gender
            </label>
            <input
              type="radio"
              name="gender"
              value="male"
              checked={ProfileDetail.Gender === "male"}
            />
            Male
            <input
              type="radio"
              name="gender"
              value="female"
              className="ml-3"
              checked={ProfileDetail.Gender === "female"}
            />
            Female
          </div>
          <div className="pt-2">
            <span className="font-bold">{"Email Address".toUpperCase()}</span>{" "}
            <span
              className="text-blue-600 font-bold cursor-pointer"
              onClick={EditEmailHandler}
            >
              EDIT
            </span>
            <p>{ProfileDetail.Email}</p>
          </div>
          <div className="pt-2">
            <span className="font-bold">{"mobile number".toUpperCase()}</span>{" "}
            <span
              className="text-blue-600 font-bold cursor-pointer"
              onClick={EditMobileHandler}
            >
              EDIT
            </span>
            <p>{ProfileDetail.Phone ? ProfileDetail.Phone : "---"}</p>
          </div>
        </div>
      </div>
      {showEditMobile && (
        <div className="fixed inset-0 backdrop-blur-[1px] flex justify-center items-center">
          <EditMobile
            onMobileClose={onMobileClose}
            OnEditPhone={OnEditPhone}
            setPhone={setPhone}
            phone={phone}
          />
        </div>
      )}
      {showEditEmail && (
        <div className="fixed inset-0 backdrop-blur-[2px] flex justify-center items-center">
          <EditEmailId
            onEmailClose={onEmailClose}
            OnEditEmail={OnEditEmail}
            Email={Email}
            setEmail={setEmail}
            showOTPBox={showOTPBox}
          />
        </div>
      )}

      {showEditAll && (
        <div className="fixed inset-0 backdrop-blur-[2px] flex justify-center items-center">
          <EditAllInformation
            onAllDetailsClose={onAllDetailsClose}
            onChange={onChange}
            AllDetail={AllDetail}
            OnEditAllDetail={OnEditAllDetail}
          />
        </div>
      )}


      {ShowOTP && (<div className="fixed inset-0 backdrop-blur-[2px] flex justify-center items-center"><OTPEnterPopup OnOTPVerify={OnOTPVerify} onChangeHandleOTP={onChangeHandleOTP} OTP={OTP}/></div>)}

    </div>
  );
};

export default ProfileComponent;
