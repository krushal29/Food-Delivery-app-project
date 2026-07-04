import mongoose from "mongoose";


const ProductSchema=new mongoose.Schema({
    Image:{
        type:String,
        required:true
    },
    Name:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    Category:{
        type:String,
        required:true
    },
    Price:{
        type:Number,
        required:true
    },
},{Collection:"ProductDetails",timestamps:true});


const ProductDetail=mongoose.model("ProductDetails",ProductSchema);

export default ProductDetail;