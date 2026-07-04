import { Router } from "express";
import { login,logout,sendOTP,signup,getAllUser,DeleteUser,LoginDetail, EditDetail,LoginMessage,sendForgotLink, forgotPassword,EmailEdit,PhoneEdit,EditAllDetails, verifyEmail } from "../controllers/userController.js";
import verifyToken from "../middleware/verifyToken.js";

const userRoute=Router();

userRoute.post('/login',login);
userRoute.post('/signup',signup);
userRoute.post('/sendOTP',sendOTP);
userRoute.post('/sendForgotLink',sendForgotLink);
userRoute.post('/forgotPassword',forgotPassword);
userRoute.get('/LoginMessage',verifyToken,LoginMessage);
userRoute.post('/deleteUser',verifyToken,DeleteUser);
userRoute.post('/EditDetail',verifyToken,EditDetail);

// Profile
userRoute.post('/EmailEdit',verifyToken,EmailEdit);
userRoute.post('/PhoneEdit',verifyToken,PhoneEdit);
userRoute.post('/EditAllDetails',verifyToken,EditAllDetails);
userRoute.post('/verifyEmail',verifyToken,verifyEmail);






userRoute.get('/logout',verifyToken,logout);
userRoute.get('/LoginDetail',verifyToken,LoginDetail);

//Admin
userRoute.get('/getAlluser',verifyToken,getAllUser); 

export default userRoute;