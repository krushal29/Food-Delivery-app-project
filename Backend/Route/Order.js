import { Router } from "express";
import  {setOrder,getCartDetail, addCart, deleteCartDetail, GetAllOrderDetail, updateStatus,getuserorder,getCountDetail, placeOrderStripe, verifyStripe,PlaceOrderEmail,uploadPDF,getPDFOrder } from "../controllers/OrderControllers.js";
import verifyToken from "../middleware/verifyToken.js";
import upload from "../middleware/multer.js";

const orderRouter=Router();


orderRouter.post('/addCart',verifyToken,addCart);
orderRouter.post('/Checkout',verifyToken,setOrder);
orderRouter.post('/deleteCart',verifyToken,deleteCartDetail);
orderRouter.post('/UpdateDeliveryStatus',verifyToken,updateStatus);
orderRouter.post('/StripePayment',verifyToken,placeOrderStripe);
orderRouter.post('/verifyStripe',verifyToken,verifyStripe);
orderRouter.post('/PlaceOrderEmail',verifyToken,PlaceOrderEmail);
orderRouter.post('/uploadPDF',upload.single("PDF"),uploadPDF);


orderRouter.get('/getCartDetail',verifyToken,getCartDetail);
orderRouter.get('/getallOrderDetail',verifyToken,GetAllOrderDetail);
orderRouter.get('/getUserOrder',verifyToken,getuserorder);
orderRouter.get('/getPDFOrder/:OrderId',verifyToken,getPDFOrder);


//Admin
orderRouter.get('/getCountDetails',verifyToken,getCountDetail);


export default orderRouter;