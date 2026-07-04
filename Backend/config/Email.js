import nodemailer from 'nodemailer';

const SendEmail = async (OTP,sendEmail) => {
    try {
        const transporter = nodemailer.createTransport({
            service: "gmail",
            secure: true,
            port: 465,
            auth: {
                user: "krushalbhadiyadra2908@gmail.com", // Replace with your email
                pass: "fhsokmgewasevwav" // Replace with your email password
            }
        });
        const mailOptions = {
            from: "krushalbhadiyadra2908@gmail.com",
            to: `${sendEmail}`,
            subject: 'Login To FoodSpot',
            html: `<div><p>Hello</p><p>Your OTP code for verification is:</p><h1>${OTP}</h1><p>This code will expire in 1 minutes</p></div>`
        };

        const emailResponse = await transporter.sendMail(mailOptions);
        return {data:true,message:"Email sent successfully",emailId:emailResponse.messageId};

    } catch (e) {
        return { data: false, message: "server Error.Please try again!!!",error:e }
    }
}


export default SendEmail;



// Welcome to FootSpot!

// Hi there,

// Thank you for choosing FootSpot — your favorite place for delicious food discoveries!

// Your One-Time Password (OTP) is: {{OTP}}

// This OTP is valid for 10 minutes. Please do not share it with anyone.

// If you did not request this, you can safely ignore this email.

// Happy ordering and enjoy your meals!

// — The FootSpot Team
