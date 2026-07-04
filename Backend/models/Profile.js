import mongoose from "mongoose";

const ProfileSchema=new mongoose.Schema({
    user_id:{
        type:mongoose.Types.ObjectId,
        require:true,
        ref:"user"
    },
    ProfileName:{
        type:String,
        require:true
    },
    Gender:{
        type:String,
        require:true
    },
    MobileNumber:{
        type:String,
        require:true
    }
},{collection:"ProfileDetails"})

const ProfileDetails=mongoose.model("ProfileDetails",ProfileSchema)
export default ProfileDetails;