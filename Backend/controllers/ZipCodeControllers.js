import ZipCodeData from "../models/Zipcode.js";

const addZipCode = async (req, res) => {
    try {
        const {Zipcode,city,State,Country}=req.body;
        if(!Zipcode||!city||!State||!Country){
            return res.status(201).json({data:false,message:"Zipcode,city,State and Country are required!!!"})
        }

        const existantOTP=await ZipCodeData.findOne({Zipcode})
        if(existantOTP) return res.status(202).json({data:false,message:"Pincode already exit!!"})

        const data={
            City:city,
            State,
            Zipcode,
            Country
        }

        const result=await ZipCodeData.create(data);

        return res.status(200).json({ data: true,message:"Zipcode added!!!" })
    } catch (e) {
        return res.status(500).json({ data: false, message: "Server Error", errro: e.message })
    }
}


const getZipCode=async (req,res)=>{
    try{
        const {Zipcode}=req.body;
        console.log(Zipcode);
        
        const data=await ZipCodeData.findOne({Zipcode})
        
        if(!data) return res.status(201).json({data:false,message:"pincode not avaiable!!!"})

        return res.status(200).json({data:true,message:data})
    }catch(e){
        return res.status(500).json({data:false,message:"Server Error",error:e.message})
    }
}


const GetAllZipCode=async(req,res)=>{
    try{
        const data=await ZipCodeData.find();
        if(!data) return res.status(201).json({data:false,message:"Data not found!!!"})
        return res.status(200).json({data:true,message:data})
    }catch(e){
        return res.status(500).json({data:false,message:"Server Error",error:e.message})
    }
}



const deleteZipcode=async(req,res)=>{
    try{
        const {id}=req.body;
        
        await ZipCodeData.deleteOne({_id:id});
        return res.status(200).json({data:true})
    }catch(e){
        return res.status(500).json({data:false,message:"Server Error",error:e.message})
    }
}



export {addZipCode,getZipCode,GetAllZipCode,deleteZipcode}