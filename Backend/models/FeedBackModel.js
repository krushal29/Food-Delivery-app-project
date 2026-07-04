import mongoose from "mongoose";

const FeedBackSchema = new mongoose.Schema({
    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
    },
    Name:{
        type:String,
        require:true
    },
    email:{
        type:String,
        require:true
    },
    FeedBack: {
        type: String,
        required: true
    },
    star: {
        type: Number,
        required: true
    }

}, { collection: "FeedbackData", timestamps: true });


const Feedback = mongoose.model("FeedbackData", FeedBackSchema);

export default Feedback;