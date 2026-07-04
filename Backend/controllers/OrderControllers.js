import dotenv from 'dotenv';
dotenv.config();
import mongoose from "mongoose";
import OrderDetail from "../models/CheckOutModel.js";
import ProductDetail from "../models/ProductModel.js";
import CartModel from '../models/CartModel.js'
import userDetails from "../models/userModel.js";
import Feedback from "../models/FeedBackModel.js";
import Stripe from 'stripe'
import OrderPlaceEmail from '../config/OrderPlaceEmail.js';
import { v2 as cloudinary } from 'cloudinary'
import fs from 'fs';
import Counter from '../models/Counter.js';


const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
const currency = 'usd';
const deliveryCharge = 12;


const getNextSequence = async (Name) => {
    try {
        const countData = await Counter.findOneAndUpdate({ _id: Name }, { $inc: { seq: 1 } }, { upsert: true, new: true })
        return countData.seq;
    } catch (e) {
        
    }
}

const setOrder = async (req, res) => {
    try {
        const user_id = req.user.id;
        const { FirstName, LastName, EmailAddress, PhoneNumber, StreetAddress, City, State, ZipCode, Country, PaymentMode } = req.body.File;
        const { Product_id, Price } = req.body;


        if (!mongoose.Types.ObjectId.isValid(user_id)) {
            return res.status(400).json({ data: false, message: "Invalid user_id or Product_id format" });
        }

        if (!FirstName || !LastName || !EmailAddress || !PhoneNumber || !StreetAddress || !City || !State || !ZipCode || !Country || !PaymentMode || !user_id || !Product_id || !Price) {
            return res.status(400).json({ data: false, message: "Please fill the Detail!!!" });
        }

        const totalOrders = await getNextSequence("OrderId")

        const OrderData = {
            user_Id: user_id,
            Product_id: Product_id,
            firstName: FirstName,
            LastName: LastName,
            Email: EmailAddress,
            PhoneNumber: PhoneNumber,
            address: {
                Street: StreetAddress,
                City: City,
                State: State,
                ZipCode: ZipCode,
                Country: Country
            },
            PaymentMode: PaymentMode,
            Price,
            OrderId: totalOrders
        }

        const order = await OrderDetail.create(OrderData);

        if (order) {
            await CartModel.deleteOne({ user_id });
            return res.status(200).json({ data: true, message: "Successfull added!!!", OrderId: order._id,OId:order.OrderId });
        }
    } catch (e) {
        return res.status(500).json({ data: false, message: "Server Error.Please Try Again!!", error: e.message });
    }
}


const getCartDetail = async (req, res) => {
    try {
        const user_id = req.user?.id;

        const CartDetail = await CartModel.findOne({ user_id });
        if (!CartDetail) {
            return res.status(400).json({ data: false, message: "Cart not found" });
        }
        const Product_Ids = CartDetail?.Product;

        let ProductDetail1 = [];
        await Promise.all(Product_Ids.map(async (val) => {
            const product = await ProductDetail.findOne({ _id: val.Product_id });
            if (product) ProductDetail1.push(product);
        }))

        for (let i = 0; i < ProductDetail1.length; i++) {
            const id = ProductDetail1[i]._id.toString();
            const ProductQun = Product_Ids.find((val) => val.Product_id === id);
            ProductDetail1[i] = {
                ...ProductDetail1[i]._doc, Quantity: ProductQun.Quantity || 0
            }
        }
        return res.status(201).json({ data: true, ProductDetail1 });

    } catch (e) {
        return res.status(500).json({ data: false, message: "Server Error.Please try again!!!", error: e.message });
    }
}

const deleteCartDetail = async (req, res) => {
    try {
        const user_id = req.user.id;
        const { product_id } = req.body;

        await CartModel.updateOne({ user_id, Product: { $elemMatch: { Product_id: product_id } } }, { $pull: { Product: { Product_id: product_id } } });

        return res.status(200).json({ data: true, message: "Delete Successfull!!" });
    } catch (e) {
        return res.status(500).json({ data: false, message: "Server Error.Please try again", error: e.message });
    }
}


const addCart = async (req, res) => {
    try {
        const { product_id } = req.body;
        const user_id = req.user.id;

        if (!product_id || !user_id) return res.status(400).json({ data: false, message: "ID not valid" });


        const existingUser = await CartModel.findOne({ user_id });
        if (existingUser) {
            const existingProduct = await CartModel.findOne({ user_id, Product: { $elemMatch: { Product_id: product_id } } });
            if (existingProduct) {
                await CartModel.updateOne({ user_id, Product: { $elemMatch: { Product_id: product_id } } }, { $inc: { "Product.$.Quantity": 1 } });
                return res.status(201).json({ data: true, message: "update Product Successfull" })
            }


            const insertData = {
                Product: {
                    Quantity: 1,
                    Product_id: product_id
                }
            }
            const insert = await CartModel.updateOne({ user_id }, {
                $push: insertData
            });
            return res.status(201).json({ data: true, message: "Product Added successfully" })
        }


        const data = {
            user_id,
            Product: {
                Quantity: 1,
                Product_id: product_id
            }
        }

        const result = await CartModel.create(data);
        await result.save();


        return res.send({ data: true, message: "Create Success" });
    } catch (e) {
        return res.status(500).json({ data: false, message: "Server Error.Please try again!!!", error: e.message });
    }
}

const GetAllOrderDetail = async (req, res) => {
    try {
        const orderData = await OrderDetail.find();


        return res.status(201).json({ data: true, message: orderData });

    } catch (e) {
        return res.status(500).json({ data: false, message: "Server Error,Please try again!!!" })
    }
}


const updateStatus = async (req, res) => {
    try {
        const { id, Status } = req.body;

        const OrderData = await OrderDetail.updateOne({ _id: id }, { DeliveryStatus: Status });

        return res.status(201).json({ data: true, message: "Successfull Added!!" })
    } catch (e) {
        return res.status(500).json({ data: false, message: "Server Error,Please try again!!!" });
    }
}



const getuserorder = async (req, res) => {
    try {
        const userId = req.user.id;
        const allOrder = await OrderDetail.find({ user_Id: userId });
        return res.status(201).json({ data: true, message: allOrder });

    } catch (e) {
        return res.status(500).json({ data: false, message: "Server Error,Please try again!!!" });
    }
}


const getCountDetail = async (req, res) => {
    try {
        const userCount = await userDetails.find();
        const ProductCount = await ProductDetail.find();
        const OrderDetails = await OrderDetail.find();
        const feedback = await Feedback.find();

        let OrderCount = 0;
        OrderDetails.map((val) => {
            const product = val.Product_id;
            OrderCount += product.length;
        })

        let FeedBackCount = 0.0;
        feedback.map((val) => {
            FeedBackCount += val.star;
        })

        let AvgFeedBack = FeedBackCount / feedback.length;

        return res.status(201).json({ data: true, userCount: userCount.length, ProductCount: ProductCount.length, OrderCount, AvgFeedBack });
    }
    catch (e) {
        return res.status(500).json({ data: false, message: "Server Error,Please try again!!!", error: e.message });
    }
}



const placeOrderStripe = async (req, res) => {
    try {
        const user_id = req.user.id;
        const { FirstName, LastName, EmailAddress, PhoneNumber, StreetAddress, City, State, ZipCode, Country, PaymentMode } = req.body.File;
        const { Product_id, Price } = req.body;
        const { origin } = req.headers;


        if (!mongoose.Types.ObjectId.isValid(user_id)) {
            return res.status(400).json({ data: false, message: "Invalid user_id or Product_id format" });
        }

        if (!FirstName || !LastName || !EmailAddress || !PhoneNumber || !StreetAddress || !City || !State || !ZipCode || !Country || !PaymentMode || !user_id || !Product_id || !Price) {
            return res.status(400).json({ data: false, message: "Please fill the Detail!!!" });
        }

        const totalOrders = await getNextSequence("OrderId")

        const OrderData = {
            user_Id: user_id,
            Product_id: Product_id,
            firstName: FirstName,
            LastName: LastName,
            Email: EmailAddress,
            PhoneNumber: PhoneNumber,
            address: {
                Street: StreetAddress,
                City: City,
                State: State,
                ZipCode: ZipCode,
                Country: Country
            },
            PaymentMode: PaymentMode,
            Price,
            OrderId: totalOrders
        }


        const newOrder = new OrderDetail(OrderData);
        await newOrder.save();

        const line_items = newOrder.Product_id.map((product) => {
            const productAmount = Math.round(product.ProductPrice * 100); // Stripe expects cents
            return {
                price_data: {
                    currency: currency,
                    product_data: {
                        name: `${product.Name}-${product.Quantity}`,
                        description: "Thank you for your order!",
                        images: [product.ProductImage],
                    },
                    unit_amount: productAmount
                },
                quantity: product.Quantity
            };
        });

        // Add delivery charge as a separate item
        if (deliveryCharge > 0) {
            line_items.push({
                price_data: {
                    currency: currency,
                    product_data: {
                        name: "Delivery Charges",
                        description: "Shipping fee",
                    },
                    unit_amount: deliveryCharge * 100
                },
                quantity: 1
            });
        }


        const session = await stripe.checkout.sessions.create({
            success_url: `${origin}/verify?success=true&orderId=${newOrder._id}`,
            cancel_url: `${origin}/verify?success=false&orderId=${newOrder._id}`,
            line_items,
            mode: "payment"
        })
        res.json({ data: true, session_url: session.url,OId:newOrder.OrderId,OrderId: order._id })

    } catch (e) {
        return res.status(500).json({ data: false, message: "Server Error,Please try again!!!", error: e.message });
    }
}


const verifyStripe = async (req, res) => {
    const { success, orderId } = req.body;
    const userId = req.user.id;

    if (success === "true") {
        await CartModel.deleteOne({ user_id: userId });
        return res.status(200).json({ data: true, message: "Payment Successfull added!!!" });
    }
    else {
        await OrderDetail.deleteOne({ _id: orderId });
        return res.status(200).json({ data: false, message: "Patment Failed!!!" })
    }

}


const PlaceOrderEmail = async (req, res) => {
    try {
        const { File, totalPrice, CartData,OID } = req.body;
        const sendEmail = await OrderPlaceEmail(File.EmailAddress, File.FirstName + "" + File.LastName, totalPrice, File.StreetAddress, File.City, File.State, File.ZipCode, File.Country, CartData,OID);

        if (!sendEmail.data) return res.status(201).json({ data: false, message: "Error during Email send!!!" });

        return res.status(200).json({ data: true, message: "Email send Successfull!!!" });
    } catch (e) {
        return res.status(500).json({ data: false, message: "Server Error,Please try again!!!", error: e });
    }
}


const uploadPDF = async (req, res) => {
    try {
        // const userId = req.user.id;
        const OrderId = req.body.OrderId
        const uploadImage1 = await cloudinary.uploader.upload(req.file.path, {
            resource_type: "raw"
        });
        const ProfilePDF = uploadImage1.secure_url;
        fs.unlinkSync(req.file.path);
        if (ProfilePDF) {
            await OrderDetail.updateOne({ _id: OrderId }, { OrderPdf: ProfilePDF })
            return res.json({ success: true, message: "Successfull!!!" });
        }
    } catch (e) {
        return res.status(500).json({ data: false, message: "Server Error,Please try again!!!", error: e })
    }
}


const getPDFOrder = async (req, res) => {
    try {
        const { OrderId } = req.params;
        const user_id = req.user.id;

        const OrderData = await OrderDetail.findOne({ _id: OrderId, user_Id: user_id });
        return res.status(200).json({ data: true, message: OrderData });
    } catch (e) {
        return res.status(500).json({ data: false, message: "Server error , Please try again!!!" })
    }
}
export { setOrder, getCartDetail, addCart, deleteCartDetail, GetAllOrderDetail, updateStatus, getuserorder, getCountDetail, placeOrderStripe, verifyStripe, PlaceOrderEmail, uploadPDF, getPDFOrder };