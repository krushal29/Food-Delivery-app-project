import { useState } from "react";
import ClipLoader from "react-spinners/ClipLoader";

const SendEmailLink = ({ onClose, onSend, sendPasswordLoading }) => {
  const [email, setEmail] = useState("");

  return (
    <div className="absolute bg-white w-[28%] p-6 shadow-2xl rounded-[5px]">
      <h1 className="text-2xl font-bold text-center">Forget Password</h1>
      <div className="mt-3 flex items-center">
        <label htmlFor="" className="">
          Email
        </label>
        <input
          type="email"
          placeholder="Email"
          className="border-1 inset-shadow-2xs border-gray-200 outline-none rounded-[5px] py-1 px-2 ml-3 w-full"
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>
      <div className="mt-5">
        <button
          type="submit"
          className="bg-black rounded-[5px] text-white py-2 px-10 cursor-pointer"
          onClick={() => onSend(email)}
        >
          {sendPasswordLoading ? (
            <ClipLoader
              color="white"
              loading={sendPasswordLoading}
              size={20}
              speedMultiplier={1}
              aria-label="Loading Spinner"
              data-testid="loader"
            />
          ) : (
            "Send"
          )}
        </button>
        <button
          type="submit"
          className="bg-black rounded-[5px] text-white py-2 px-10 cursor-pointer ml-3"
          onClick={onClose}
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default SendEmailLink;
