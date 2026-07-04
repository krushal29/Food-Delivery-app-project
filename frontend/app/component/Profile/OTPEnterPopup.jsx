import { useState } from "react";
import { Link } from "react-router";



const OTPEnterPopup = ({OnOTPVerify,onChangeHandleOTP,OTP}) => {
  return (
    // <div className="h-screen flex justify-center items-center">
    <div className="shadow-2xl bg-white p-6 w-[25%] rounded-[5px]">
      <h1 className="text-xl font-bold text-center mb-4">Update Your Email</h1>
      <p className="text-center text-sm text-gray-600 mb-6">
        Enter the 6-digit code sent to your email. This code is valid for the next 1 minute.
      </p>

      <div className="flex justify-between space-x-2 mb-6">
        {[...Array(6)].map((_, index) => (
          <input
            key={index}
            type="text"
            name={index}
            value={OTP[index]}
            onChange={onChangeHandleOTP}
            maxLength="1"
            className="w-10 h-10 text-center border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        ))}
      </div>

      <button className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition" onClick={OnOTPVerify}>
        Update Email
      </button>

      <p className="text-center text-sm text-gray-600 mt-4">
        Didn’t get the code?{" "}
        <Link to="/resend" className="text-blue-600 hover:underline">
          Resend Code
        </Link>
      </p>
    </div>
    // </div>
  );
};

export default OTPEnterPopup;
