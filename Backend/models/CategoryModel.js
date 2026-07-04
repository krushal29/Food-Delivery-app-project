import mongoose from 'mongoose'

const CategorySchema=new mongoose.Schema({
    CategoryName:{
        type:String,
        trim:true,
        required:true
    },
    ProductName:{
        type:String,
        trim:true,
        required:true
    },
    TotalItemSell:{
        type:Number,
        required:true,
    },
    Profits:{
        type:Number,
        required:true
    },
    searchCount:{
        type:Number,
        required:true
    }
},{collection:"CategoryDetail",timestamps:true})


const CategoryModel=mongoose.model("CategoryDetail",CategorySchema);

export default CategoryModel;