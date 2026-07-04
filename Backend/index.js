import express from 'express'
import connectDB from './config/mongo.js';
import dotenv from 'dotenv'
import cors from 'cors'
import userRoute from './Route/user.js';
import ProductRoute from './Route/Product.js';
import orderRouter from './Route/Order.js';
import FeedbackRouter from './Route/FeedBack.js';
import CategoryRouter from './Route/Category.js';
import connectCloudinary from './config/cloudinary.js';
import ZipCodeRouter from './Route/ZipCode.js';

const port=80
const app=express();



app.use(express.json({limit:'50mb'}));
app.use(express.urlencoded({ limit: '50mb', extended: true }));
app.use(cors());
dotenv.config();


//Database connect
connectDB();
connectCloudinary();



app.use('/api/user',userRoute);
app.use('/api/product',ProductRoute);
app.use('/api/order',orderRouter);
app.use('/api/feedback',FeedbackRouter);
app.use('/api/category',CategoryRouter);
app.use('/api/Zipcode',ZipCodeRouter);

app.listen(port,()=>{
    console.log("server is running "+port); 
})
