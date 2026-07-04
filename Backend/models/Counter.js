import mongoose from "mongoose";


const CounterSchema=new mongoose.Schema({
    _id:{
        type:String
    },
    seq:{
        type:Number,
        default:0
    }
},{collation:"Counter",timestamps:true})


const Counter=mongoose.model("Counter",CounterSchema);

export default Counter