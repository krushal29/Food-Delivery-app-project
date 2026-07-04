

const Offers = () => {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold">Need update on latest Offers</h1>
      <p className="pt-6">Subscribe to our newsletter to get freqeunt update</p>
      <div className="flex justify-center mt-4">
        <div className="w-2xl rounded-3xl border-2 border-red-800 flex align-middle items-center pl-4">
          <input
            type="text"
            placeholder="Enter your email"
            className="w-full outline-none"
          />
          <label
            htmlFor=""
            className="h-full text-[0.8rem] bg-red-600 py-3 w-[20%] rounded-br-2xl rounded-tr-2xl font-bold cursor-pointer"
          >
            Join Now
          </label>
        </div>
      </div>
    </div>
  );
};

export default Offers;
