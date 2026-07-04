import { Router } from "express";
import { deleteProduct, filterProduct, getproduct, setProduct, uploadImage,EditProductDetails } from "../controllers/ProductController.js";
import upload from "../middleware/multer.js";
import verifyToken from "../middleware/verifyToken.js";


const ProductRoute = Router();

ProductRoute.post('/setProduct',setProduct);
ProductRoute.post('/uploadImage',upload.single("Image"),uploadImage);
ProductRoute.post('/deleteProduct',verifyToken,deleteProduct);
ProductRoute.post('/EditProduct',verifyToken,EditProductDetails);

ProductRoute.get('/getproduct',getproduct);
ProductRoute.get('/FilterProduct/:Category',filterProduct);


export default ProductRoute;