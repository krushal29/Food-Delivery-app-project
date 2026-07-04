import nodemailer from 'nodemailer'

const ForgotLink = async (sendEmail) => {
    try {
        const transporter = nodemailer.createTransport({
            service: "gmail",
            secure: true,
            port: 465,
            auth: {
                user: "krushalbhadiyadra2908@gmail.com",
                pass: "fhsokmgewasevwav"
            }
        });

        const mailOptions = {
            from: "krushalbhadiyadra2908@gmail.com",
            to: `${sendEmail}`,
            subject: "",
            html: `<a href="http://localhost:5173/ForgotPassword?${encodeURIComponent(sendEmail)}"}>forgotPassword</a>`
        }


        const emailResponse = await transporter.sendMail(mailOptions);

        return { data: true, message: "Email sent successfully", emailId: emailResponse.messageId };
    } catch (e) {
        return { data: false, message: "Server Erorr.Please try again!!!", erorr: e }
    }
}
export default ForgotLink;