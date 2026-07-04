

const AddCityPopup = ({onCloseHandle,OnSubmitHandle,onChangeHandle,form}) => {
  return (
        <div className="shadow-2xl w-1/4 bg-white p-5 rounded-2xl">
            <h1 className="text-2xl font-bold">Add City</h1>
            <div className="w-full pt-5">
                <input type="text" className="w-full border py-1 px-2 rounded-[5px] outline-none" placeholder="Enter Pincode" name="Zipcode" value={form.Zipcode} onChange={onChangeHandle}/>
            </div>
            <div className="w-full pt-3">
                <input type="text" className="w-full border py-1 px-2 rounded-[5px] outline-none" placeholder="Enter City" name="city" value={form.city} onChange={onChangeHandle}/>
            </div>
            <div className="w-full pt-3">
                <input type="text" className="w-full border py-1 px-2 rounded-[5px] outline-none" placeholder="Enter State" name="State" value={form.State} onChange={onChangeHandle}/>
            </div>
            <div className="w-full pt-3">
                <input type="text" className="w-full border py-1 px-2 rounded-[5px] outline-none" placeholder="Enter Country" name="Country" value={form.Country} onChange={onChangeHandle} />
            </div>

            <div className="mt-7">
                <button className="bg-black text-white mr-1 py-2 px-9 rounded-[5px] cursor-pointer" onClick={onCloseHandle}>Close</button>
                <button className="bg-gray-500 text-white mr-1 py-2 px-9 rounded-[5px] cursor-pointer" onClick={OnSubmitHandle}>Add</button>
            </div>
        </div>
  )
}

export default AddCityPopup