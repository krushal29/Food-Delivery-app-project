import nodemailer from 'nodemailer'

const sendEmail = async (sendEmail, userName) => {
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
            subject: "Welcome to FootSpot – Your Account is Ready!",
            html: `<h3>hello ${userName}</h3><p><span className="font-bold">Congratulations!</span> Your account has been successfully created with FootSpot</p><p>We are excited to have you on board! You can now log in and explore our services.</p><p>If you need any assistance or have questions, our support team is always here to help.</p><h3>Thank you for joining us,</h3><h3>— The FootSpot Team</h3>`
        }

        const emailResponse = await transporter.sendMail(mailOptions);

        return { data: true, message: "Email sent successfully", emailId: emailResponse.messageId };

    } catch (e) {
        return { data: false, message: "Server Erorr.Please try again!!!", erorr: e }
    }
}


export default sendEmail;