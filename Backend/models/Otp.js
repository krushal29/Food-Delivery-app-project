import mongoose from "mongoose";

const OtpSchema = new mongoose.Schema({
    Otp: {
        type: Number,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now,
        expires: 60//TTL: 5 minutes
    }
}, { Collection: "OtpDetail" })



const OtpDetail = mongoose.model("OtpDetail", OtpSchema);

export default OtpDetail;