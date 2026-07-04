import mongoose from 'mongoose'

const ZipCodeSchema=new mongoose.Schema({
    City:{
        type:String,
        required:true
    },
    State:{
        type:String,
        required:true
    },
    Zipcode:{
        type:Number,
        required:true,
        unique:true
    },
    Country:{
        type:String,
        required:true
    }
})

const ZipCodeData=mongoose.model("ZipCodeData",ZipCodeSchema)

export default ZipCodeData;