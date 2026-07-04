import React, { useState } from "react";
import axios from "axios";
import { backendurl } from "../../root";
import { useNavigate } from "react-router";
import { IoCloudUpload } from "react-icons/io5";
import ClipLoader from "react-spinners/ClipLoader";

const AddProductCompoenent = () => {
  const navigate = useNavigate();
  const [loading,setLoading]=useState(false);
  const [File, setFile] = useState({
    Image: null,
    ProductName: "",
    ProductDescription: "",
    ProductCategory: "All",
    ProductPrice: 0,
  });

  const OnChanges = (e) => {
    const { value, name } = e.target;
    setFile({ ...File, [name]: value });
  };

  const OnFileChange = async (e) => {
    try {
      const Image = e.target.files[0];
      const formData = new FormData();
      formData.append("Image", Image);
      const data = await axios.post(
        `${backendurl}/product/uploadImage`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log("Imgae", data);
      if (data.data.success) {
        setFile({ ...File, Image: data.data.ImageLink });
        alert("Image Uploaded");
      } else {
        alert("Please Image upload!!!");
      }
    } catch (e) {
      console.log(e.message);
    }
  };

  const OnSubmitHandle = async (e) => {
    e.preventDefault();
    setLoading(true);
    if (
      !File.Image ||
      !File.ProductCategory ||
      !File.ProductDescription ||
      !File.ProductName ||
      !File.ProductPrice
    ) {
      setLoading(false);
      alert("Please fill all the Detail");
    } else {
      try {
        const data = await axios.post(
          `${backendurl}/product/setProduct`,
          File,
          {
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        const result = data.data;
        if (result.data) {
          navigate("/List");
          setLoading(false);
        } else {
          setLoading(false);
          alert(result.message);
        }
      } catch (e) {
        setLoading(false);
        console.log(e.message);
      }finally{
        setLoading(false);
      }
    }
  };

  return (
    <div className="p-10 w-[45%]">
      <form action="">
        <div>
          <p>Upload Image</p>
          <div className="flex">
            <input
              type="file"
              className="drag-drop"
              id="drag-drop"
              onChange={OnFileChange}
              hidden
            />

            <label
              htmlFor="drag-drop"
              className="bg-gray-200 flex w-[20%] h-[120px] mt-2 border-1 border-dashed justify-center items-center"
            >
              {!File.Image ? (
                <>
                  <IoCloudUpload style={{ fontSize: "50px", color: "gray" }} />
                  <p className="pl-2">Upload</p>
                </>
              ) : (
                <img className="bg-white" src={File.Image} alt="" />
              )}
            </label>
            {/* <button>Upload Image</button> */}
          </div>
        </div>
        <div className="pt-2">
          <p className="text-gray-800">Product Name</p>
          <input
            className="w-full mt-1 outline-none py-1 px-2 rounded-[5px] border-gray-400 border-1"
            type="text"
            name="ProductName"
            value={File.ProductName}
            onChange={OnChanges}
            placeholder="Enter Product Name"
          />
        </div>
        <div className="pt-10">
          <p className="text-gray-800">Product Description</p>
          <textarea
            className="w-full border-1 px-2 py-1 border-gray-400 outline-none"
            name="ProductDescription"
            value={File.ProductDescription}
            onChange={OnChanges}
            id=""
            placeholder="Type product description "
            rows={5}
          ></textarea>
        </div>
        <div className="pt-10 flex">
          <div className="">
            <p className="text-gray-800">Product Category</p>
            <select
              name="ProductCategory"
              value={File.ProductCategory}
              onChange={OnChanges}
              id=""
              className="p-2 border-1 border-gray-400 mt-1"
            >
              <option value="All">All</option>
              <option value="Spaghetti">Spaghetti</option>
              <option value="Pizza">Pizza</option>
              <option value="Rice">Rice</option>
              <option value="Noodles">Noodles</option>
              <option value="Chicken">Chicken</option>
              <option value="Drinks">Drinks</option>
            </select>
          </div>
          <div className="ml-10">
            <p className="text-gray-800">Product Price</p>
            <input
              className="border-1 border-gray-400 mt-1 w-1/2"
              type="number"
              value={File.ProductPrice}
              name="ProductPrice"
              onChange={OnChanges}
            />
          </div>
        </div>
        <div className="bg-emerald-300 w-1/3 text-center rounded-[5px] mt-10 cursor-pointer">
          <button
            className="py-2 text-white cursor-pointer"
            type="submit"
            onClick={OnSubmitHandle}
          >
            {loading?<ClipLoader size={18} loading={loading}/>:"ADD PRODUCT"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddProductCompoenent;
