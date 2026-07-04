const EditMobile = ({ onMobileClose, OnEditPhone, setPhone, phone }) => {
  return (
    <div className="shadow-2xl bg-white p-6 w-[25%] rounded-[5px]">
      <h1 className="text-2xl font-bold">Edit Mobile Number</h1>
      <div className="mt-3">
        <input
          type="text"
          placeholder="Enter Mobile Number"
          className="w-full border-1 border-gray-600 py-1 px-2 rounded-[5px]"
          required
          name="Phone"
          maxLength={10}
          value={phone}
          onChange={(e)=>setPhone(e.target.value)}
        />
      </div>
      <div className="mt-3">
        <button
          className="bg-black text-white py-2 px-5 rounded-[5px] cursor-pointer"
          onClick={onMobileClose}
        >
          Close
        </button>
        <button
          className="bg-black text-white ml-2 py-2 px-5 rounded-[5px] cursor-pointer"
          onClick={OnEditPhone}
        >
          Edit
        </button>
      </div>
    </div>
  );
};

export default EditMobile;
