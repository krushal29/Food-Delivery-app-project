import ProductDetail from "../models/ProductModel.js";
import { v2 as cloudinary } from 'cloudinary'
import fs from 'fs';



const uploadImage = async (req, res) => {
    try {
        const Image = req.file.path;
        if (!Image) {
            return res.status(400).json({ data: false, message: "Please upload an image!" });
        }
        const uploadImage1 = await cloudinary.uploader.upload(Image);
        const ProfileImage = uploadImage1.secure_url;
        fs.unlinkSync(req.file.path);
        res.json({ success: true, ImageLink: ProfileImage });
    } catch (e) {
        res.status(500).json({ data: false, message: "Server Error.Please try again!!!", error: e.message })
    }
}


const setProduct = async (req, res) => {
    try {
        const { Image, ProductName, ProductDescription, ProductCategory, ProductPrice } = req.body;
        if (!Image || !ProductName || !ProductDescription || !ProductCategory || !ProductPrice) {
            return res.status(400).json({ data: false, message: "Please fill all the details and upload an image!" });
        }

        const Productdata = {
            Image: Image,
            Name: ProductName,
            description: ProductDescription,
            Category: ProductCategory,
            Price: ProductPrice,
        }


        const Product = await ProductDetail.create(Productdata);
        return res.status(201).send({ data: true, message: Product });

    } catch (e) {
        return res.status(500).json({ data: false, message: "Server error, please try again later!", error: e.message });
    }
}


const getproduct = async (req, res) => {
    try {
        const ProductData = await ProductDetail.find();
        if (ProductData) {
            return res.status(201).json({ data: true, message: ProductData });
        }
    } catch (e) {
        return res.status(500).json({ data: false, message: "Server error, please try again later!", error: e.message });
    }
}


const filterProduct = async (req, res) => {
    try {
        const { Category } = req.params;
        if (Category === "All") {
            const ProductData = await ProductDetail.find();
            if (ProductData) {
                return res.status(201).json({ data: true, message: ProductData });
            }
        }
        const filterData = await ProductDetail.find({ Category: Category });
        if (filterData) return res.status(201).json({ data: true, message: filterData });
    } catch (e) {
        return res.status(500).json({ data: false, message: "Server error,Please try again later!" })
    }
}



const deleteProduct = async (req, res) => {
    try {

        const { product_id } = req.body;
        const user_id = req.user.id;

        await ProductDetail.deleteOne({ _id: product_id });
        return res.status(201).json({ data: true, message: "Data Delete Successfull!!!" });
    } catch (e) {
        return res.status(500).json({ data: false, message: "Server error.Please try again later!" });
    }
}


const EditProductDetails = async (req, res) => {
    try {
        const { File, id } = req.body;

        await ProductDetail.updateOne({ _id: id }, { Image: File.Image, Name: File.ProductName, description: File.ProductDescription, Category: File.ProductCategory, Price: File.ProductPrice });

        return res.status(200).json({ data: true, message: "Product Update Successfull" });
    } catch (e) {
        return res.status(500).json({ data: false, message: "Server error.Please try again later!" });
    }
}

export { setProduct, uploadImage, getproduct, filterProduct, deleteProduct, EditProductDetails };