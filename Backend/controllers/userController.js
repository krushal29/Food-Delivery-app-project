import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import userDetails from '../models/userModel.js';
import SendEmail from '../config/Email.js';
import CartModel from '../models/CartModel.js';
import OrderDetail from '../models/CheckOutModel.js';
import sendEmail from '../config/SuccessFullEmail.js';
import ForgotLink from '../config/ForgotLink.js';
import ProfileDetails from '../models/Profile.js';
import OtpDetail from '../models/Otp.js';
import sendMessage from './telegramControllers.js';

const createToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_TOKEN_KEY);
}



const login = async (req, res) => {
    try {

        const { Email, Password } = req.body;

        if (!Email || !Password) return res.status(400).json({ data: false, message: "Please Fill all the Fields" });

        const user = await userDetails.findOne({ email: Email });
        console.log(user, "user")

        if (user) {
            const ComparePassword = await bcrypt.compare(Password, user.Password);
            if (ComparePassword) {
                const token = createToken(user._id);
                await userDetails.updateOne({ email: Email }, { isLogin: true });


                //telegram Messgae
                await sendMessage(user.email, user.role);

                return res.status(200).json({ data: true, message: "login Successfull", token, role: user.role });
            } else {
                return res.status(401).json({ data: false, message: "Incorrect password" })
            }

        } else {
            return res.status(404).json({ data: false, message: "User not found" });
        }
    } catch (e) {
        return res.status(500).json({ data: false, message: "Server Error.Please try again", error: e.message });
    }
}


const signup = async (req, res) => {
    try {
        const { UserName, UserEmail, Password, OTP } = req.body;

        if (!UserName || !UserEmail || !Password || !OTP) return res.status(400).json({ data: false, message: "Please fill the details" });


        const OTPUser = await OtpDetail.findOne({ email: UserEmail });
        const existingUser = await userDetails.findOne({ email: UserEmail });

        if (OTPUser.Otp.toString() !== OTP.toString()) return res.status(400).json({ data: false, message: "OTP not valid" })
        if (existingUser) {
            return res.status(400).json({ data: false, message: "user already exits.Please Try again!!!" });
        }
        const hashedPassword = await bcrypt.hash(Password, 13);

        const userData = {
            Name: UserName,
            email: UserEmail,
            Password: hashedPassword,
        }

        const user = await userDetails.create(userData);


        const token = createToken(user._id);

        if (!user) {
            return res.status(500).json({ data: false, message: "Failed to create user. Please try again later." });
        }
        else {
            await OtpDetail.deleteOne({ email: UserEmail })
            await userDetails.updateOne({ email: UserEmail }, { isLogin: true });
            return res.status(200).json({ data: true, message: "Data added!!", token, role: user.role });
        }

    } catch (e) {
        return res.status(500).json({ data: false, message: "Server Error.Please Try Again!!", error: e.message })
    }
}

const logout = async (req, res) => {
    try {
        const token = req.header('Authorization')?.replace('Bearer ', '');
        console.log(token);

        const user = jwt.verify(token, process.env.JWT_TOKEN_KEY);

        await userDetails.updateOne({ _id: user.id }, { isLogin: false });

        return res.status(200).json({ data: true, message: "Logout Successfull!!!" });
    } catch (e) {
        return res.status(500).json({ data: false, message: "Server Error.Please try again!!" });
    }
}


const sendOTP = async (req, res) => {
    try {
        const { Email } = req.body;
        if (!Email) {
            return res.status(400).json({ data: false, message: "Email is required" });
        }

        const OTP = Math.floor(100000 + Math.random() * 900000);
        const resopnse = await SendEmail(OTP.toString(), Email);

        if (!resopnse) {
            return res.status(400).json({ data: false, message: "OTP Fetch Error,Please try again." });
        }

        const UserEmail = await OtpDetail.findOne({ email: Email });

        if (UserEmail) {
            await OtpDetail.updateOne({ email: Email }, { Otp: OTP });
        }
        else {
            await OtpDetail.insertOne({ email: Email, Otp: OTP })
        }

        return res.status(201).json({ data: true, resopnse: resopnse });

    } catch (e) {
        return res.status(500).json({ data: false, message: "Server Error,Please try again!!", error: e.message });
    }
}

const getAllUser = async (req, res) => {
    try {
        const allUser = await userDetails.find();
        if (allUser) {
            return res.status(201).json({ data: true, message: allUser })
        }
    } catch (e) {
        return res.status(500).json({ data: false, message: "Server Error," })
    }
}

const DeleteUser = async (req, res) => {
    try {
        const { user_id } = req.body;
        if (!user_id) return res.status(401).json({ data: false, message: "User Id not valid" });

        await CartModel.deleteOne({ user_id: user_id });
        await OrderDetail.deleteMany({ user_Id: user_id });
        await userDetails.deleteOne({ _id: user_id });
        return res.status(201).json({ data: true, message: "delete Successfull!!!" });
    } catch (e) {
        return res.status(500).json({ data: false, message: "Server Error,", error: e })
    }
}

const LoginDetail = async (req, res) => {
    try {
        const ID = req.user.id;
        const UserDetails1 = {}
        const Details = await userDetails.findOne({ _id: ID });
        if (Details) {
            UserDetails1["UserName"] = Details["Name"]
            UserDetails1["Email"] = Details["email"]
            UserDetails1["role"] = Details["role"]

        }

        if (!Details) {
            return res.status(201).json({ data: false, message: "User not Found" });
        }

        const ProfileDetail = await ProfileDetails.findOne({ user_id: ID });
        if (ProfileDetail) {
            UserDetails1["Name"] = ProfileDetail["ProfileName"]
            UserDetails1["Gender"] = ProfileDetail["Gender"]
            UserDetails1["Phone"] = ProfileDetail?.MobileNumber
        }

        return res.status(200).json({ data: true, message: UserDetails1 });
    } catch (e) {
        return res.status(500).json({ data: false, message: "Server Error,", error: e })
    }

}


const EditDetail = async (req, res) => {
    try {
        const { formData, id } = req.body;
        await userDetails.updateOne({ _id: id }, { Name: formData.Name, email: formData.email, role: formData.role });

        return res.status(200).json({ data: true, message: "Data Successfull Update" });
    } catch (e) {
        return res.status(500).json({ data: false, message: "Server Error", error: e })
    }
}

const LoginMessage = async (req, res) => {
    try {
        const Id = req.user.id;
        const userDetail = await userDetails.findOne({ _id: Id });
        const MessageRes = await sendEmail(userDetail.email, userDetail.Name);

        return res.status(200).json({ data: true, message: MessageRes });
    } catch (e) {
        return res.status(500).json({ data: false, message: "Server Error", error: e })
    }
}


const sendForgotLink = async (req, res) => {
    try {
        const { email } = req.body;
        const sendEmail = await ForgotLink(email);
        if (!sendEmail.data) {
            return res.status(400).json({ data: false, message: "Error during send Email!!!" })
        }
        return res.status(200).json({ data: true, message: sendEmail });

    } catch (e) {
        return res.status(500).json({ data: false, message: "Server Error", error: e })
    }
}

const forgotPassword = async (req, res) => {
    try {
        const { FormData } = req.body;
        if (!(FormData.password === FormData.confirmPassword)) return res.status(201).json({ data: false, message: "Password does not Same!!!" });

        const hashedPassword = await bcrypt.hash(FormData.password, 13);

        await userDetails.updateOne({ email: FormData.email }, { Password: hashedPassword })

        return res.status(200).json({ data: true });
    } catch (e) {
        return res.status(500).json({ data: false, message: "Server Error", error: e })
    }
}



const EmailEdit = async (req, res) => {
    try {
        const { Email } = req.body;
        const id = req.user.id;

        if (!Email) {
            return res.status(400).json({ data: false, message: "Email is required" });
        }

        const OTP = Math.floor(100000 + Math.random() * 900000);
        const resopnse = await SendEmail(OTP.toString(), Email);

        if (!resopnse) {
            return res.status(400).json({ data: false, message: "OTP Fetch Error,Please try again." });
        }

        const UserEmail = await OtpDetail.findOne({ email: Email });

        if (UserEmail) {
            await OtpDetail.updateOne({ email: Email }, { Otp: OTP });
        }
        else {
            await OtpDetail.insertOne({ email: Email, Otp: OTP })
        }


        return res.status(200).json({ data: true, message: "Email Edit Successfull!!!" });
    } catch (e) {
        return res.status(500).json({ data: false, message: "Server Error", error: e })
    }
}

const verifyEmail = async (req, res) => {
    const { OTP, Email } = req.body;
    try {
        const OTPData = await OtpDetail.findOne({ email: Email });

        if (!OTPData) {
            return res.status(201).json({ data: false, message: "OTP not send!!" })
        }

        const BackOTP = OTPData.Otp;


        if (BackOTP == OTP) {
            await userDetails.updateOne({ _id: id }, { email: Email });
            return res.status(200).json({ data: true })
        }
        else {
            return res.status(201).json({ data: false, message: "OTP not Valid.please try again!!!" })
        }

    } catch (e) {
        return res.status(500).json({ data: false, message: "Server Error", error: e })
    }
}




const PhoneEdit = async (req, res) => {
    try {
        const { phone } = req.body;
        const id = req.user.id;

        await ProfileDetails.updateOne({ user_id: id }, { MobileNumber: phone });


        return res.status(200).json({ data: true, message: "Insert Successfull" })
    } catch (e) {
        return res.status(500).json({ data: false, message: "Server Error", error: e })
    }
}

const EditAllDetails = async (req, res) => {
    try {
        const { AllDetail } = req.body;
        const id = req.user.id;
        const Profile = await ProfileDetails.findOne({ user_id: id });
        if (!Profile) {
            const result = await ProfileDetails.insertOne({ user_id: id, ProfileName: AllDetail.name, Gender: AllDetail.gender, MobileNumber: AllDetail.Phone })
            if (result) return res.status(200).json({ data: true, message: "Insert SuccessFull" })
            else return res.status(400).json({ data: false, message: "Error During InsertData" })
        }
        await ProfileDetails.updateOne({ user_id: id }, { ProfileName: AllDetail.name, Gender: AllDetail.gender, MobileNumber: AllDetail.Phone })
        return res.status(200).json({ data: true, message: "Update Successfull" })
    } catch (e) {
        return res.status(500).json({ data: false, message: "Server Error", error: e })
    }
}


export { login, signup, logout, sendOTP, getAllUser, DeleteUser, LoginDetail, EditDetail, LoginMessage, sendForgotLink, forgotPassword, EmailEdit, PhoneEdit, EditAllDetails, verifyEmail };