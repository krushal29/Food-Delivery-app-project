import { useState } from "react";
import { IoCloudUpload } from "react-icons/io5";
import axios from "axios";
import { backendurl } from "../../root";

const EditProduct = ({ token, Product, OnClose }) => {
  const [File, setFile] = useState({
    Image: Product?.Image || "",
    ProductName: Product?.Name || "",
    ProductDescription: Product.description || "",
    ProductCategory: Product.Category || "",
    ProductPrice: Product?.Price || 0,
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

  const OnSubmitHandle = async () => {
    try {
      const fetchData=await axios.post(
        `${backendurl}/product/EditProduct`,
        { File, id: Product._id },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const result=fetchData.data;
      if(result.data){
        OnClose();
      }
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <div className="shadow-2xl bg-white relative w-[45%] p-6 rounded-2xl">
      <form action="">
        <div>
          <p>Upload Image</p>
          <div className="flex">
            <input
              type="file"
              className="drag-drop"
              id="drag-drop"
              hidden
              onChange={OnFileChange}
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
        <div className="rounded-[5px] mt-10 cursor-pointer">
          <button
            className="bg-emerald-300 rounded-[5px] px-3 py-2 text-white cursor-pointer"
            type="submit"
            onClick={OnSubmitHandle}
          >
            ADD PRODUCT
          </button>
          <button
            className="bg-emerald-300 rounded-[5px] ml-2 px-3 py-2 text-white cursor-pointer"
            onClick={OnClose}
          >
            Close
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditProduct;
