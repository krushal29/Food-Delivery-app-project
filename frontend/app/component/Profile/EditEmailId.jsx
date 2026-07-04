
const EditEmailId = ({ onEmailClose, OnEditEmail, Email, setEmail,showOTPBox }) => {

  return (
    <div className="shadow-2xl bg-white p-6 w-[25%] rounded-[5px]">
      <h1 className="text-2xl font-bold">Edit Email</h1>
      <div className="mt-3">
        <input
          type="email"
          name="email"
          value={Email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border-1 border-gray-600 py-1 px-2 rounded-[5px]"
        />
      </div>
      <div className="mt-3">
        <button
          className="bg-black text-white py-2 px-5 rounded-[5px] cursor-pointer"
          onClick={onEmailClose}
        >
          Close
        </button>
        <button onClick={showOTPBox} className="bg-black text-white ml-2 py-2 px-5 rounded-[5px] cursor-pointer" onClick={OnEditEmail}>
          Edit
        </button>
      </div>
    </div>
  );
};

export default EditEmailId;
