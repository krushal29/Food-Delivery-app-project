import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema({
    user_Id: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
    },
    Product_id: {
        type: Array,
        default: [],
        required: true
    },
    firstName: {
        type: String,
        required: true,
        trim: true
    },
    LastName: {
        type: String,
        required: true,
        trim: true
    },
    Email: {
        type: String,
        required: true,
        trim: true
    },
    PhoneNumber: {
        type: String,
        required: true,
        trim: true
    },
    address: {
        Street: {
            type: String,
            required: true,
        },
        City: {
            type: String,
            required: true,
            trim: true
        },
        State: {
            type: String,
            required: true,
            trim: true
        },
        ZipCode: {
            type: String,
            required: true,
            trim: true
        },
        Country: {
            type: String,
            required: true,
            trim: true
        },
    },
    PaymentMode: {
        type: String,
        required: true,
        trim: true
    },
    DeliveryStatus: {
        type: String,
        default: "Order Placed"
    },
    Price: {
        type: Number,
        default: true
    },
    OrderId:{
        type:Number,
        default:0,
    },
    OrderPdf: {
        type: String,
        default:"Krudhal"
    },
}, { collection: "OrderData", timestamps: true });


const OrderDetail = mongoose.model("OrderData", OrderSchema);

export default OrderDetail;