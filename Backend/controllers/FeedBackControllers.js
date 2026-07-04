import Feedback from "../models/FeedBackModel.js";



const setFeedback = async (req, res) => {
    try {
        const userId = req.user.id;
        console.log(req.body);
        const { Name, email, Comment, rating } = req.body.form;


        if (!userId) return res.status(400).json({ data: false, message: "user_id not proper" });


        if (!Name || !email || !Comment || !rating) return res.status(400).json({ data: false, message: "Enter all details!!!" });

        const FeedbackData = {
            user_id: userId,
            Name: Name,
            email: email,
            FeedBack: Comment,
            star: rating
        }


        const FeedbackDemo = await Feedback.create(FeedbackData);
        if (FeedbackDemo) return res.json({ data: true, message: "Feedback Successfull Added!!!" });

    } catch (e) {
        return res.status(500).json({ data: false, message: "Server error, please try again later!", error: e.message });
    }
}

const getFeedBack=async (req,res) => {
    try{
        const result=await Feedback.find();
        if(result){
            return res.status(200).json({data:true,message:result});
        }
    }catch(e){
        return res.status(500).json({ data: false, message: "Server error, please try again later!", error: e.message });
    }
}
export {setFeedback,getFeedBack};