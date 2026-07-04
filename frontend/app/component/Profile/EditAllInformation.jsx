const EditAllInformation = ({ onAllDetailsClose, onChange, AllDetail,OnEditAllDetail }) => {
  return (
    <div className="shadow-2xl bg-white p-6 w-[25%] rounded-[5px]">
      <h1 className="text-2xl font-bold">Edit Details</h1>
      <div className="pt-3">
        <input
          type="text"
          placeholder="Full Name"
          className="w-full border-1 border-gray-600 py-1 px-2 rounded-[5px]"
          name="name"
          value={AllDetail.name}
          onChange={onChange}
          required
        />
      </div>
      <div className="pt-3">
        <input
          type="email"
          placeholder="Enter Email"
          name="Email"
          value={AllDetail.Email}
          onChange={onChange}
          className="w-full border-1 border-gray-600 py-1 px-2 rounded-[5px]"
          
        />
      </div>
      <div className="pt-3">
        <input type="radio" name="gender" value="male" onChange={onChange} checked={AllDetail.gender === "male"}/>
        Male
        <input
          type="radio"
          className="ml-3"
          name="gender"
          value="female"
          onChange={onChange}
          checked={AllDetail.gender === "female"}
        />
        Female
      </div>
      <div className="pt-3">
        <input
          type="text"
          placeholder="Enter Phone"
          name="Phone"
          value={AllDetail.Phone}
          onChange={onChange}
          maxLength={10}
          required
          className="w-full border-1 border-gray-600 py-1 px-2 rounded-[5px]"
        />
      </div>
      <div className="mt-3">
        <button
          className="bg-black text-white py-2 px-5 rounded-[5px] cursor-pointer"
          onClick={onAllDetailsClose}
        >
          Close
        </button>
        <button className="bg-black text-white ml-2 py-2 px-5 rounded-[5px] cursor-pointer" onClick={OnEditAllDetail}>
          Edit
        </button>
      </div>
    </div>
  );
};

export default EditAllInformation;
