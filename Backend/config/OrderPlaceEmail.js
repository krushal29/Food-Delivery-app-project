import nodemailer from 'nodemailer'

const OrderPlaceEmail = async (sendEmail, userName, totalPrice, StreetAddress, City, State, ZipCode, Country, CartData,OID) => {
    try {
        console.log('====================================');
        console.log(sendEmail);
        console.log('====================================');
        const cartItemsHTML = CartData.map((val) =>
            `<li>${val.Name} ₹${val.Price}</li>`
        ).join('');

        const transporter = nodemailer.createTransport({
            service: "gmail",
            secure: true,
            port: 466,
            auth: {
                user: "krushalbhadiyadra2908@gmail.com",
                pass: "fhsokmgewasevwav"
            }
        });

        const mailOptions = {
            from: "krushalbhadiyadra2908@gmail.com",
            to: `${sendEmail}`,
            subject: "Order Confirmation - FoodSpot",
            html: `
            <div>
    <div>
        <p>Dear ${userName},</p>
        <p>Thank you for placing your trust in us. This correspondence serves as official confirmation of your recent transaction. You will receive a subsequent update once your order has been dispatched for delivery.</p>
    </div>
    <div>
        <h2>Order Overview (Order #${OID}):</h2>
        <ul>
            ${cartItemsHTML}
        </ul>
        <p><strong>Total Amount Due:</strong> ₹${totalPrice + 12}</p>
    </div>
    <div>
        <h3>Client Information</h3>
        <div>
            <h4>Shipping Destination:</h4>
            <p>${StreetAddress}</p>
            <p>${City}, ${State} ${ZipCode}</p>
            <p>${Country}</p>
        </div>
        <div>
            <h4>Billing Details:</h4>
            <p>${StreetAddress}</p>
            <p>${City}, ${State} ${ZipCode}</p>
            <p>${Country}</p>
        </div>
        <div>
            <button>Monitor Shipment Status</button>
        </div>
    </div>
    <div>
        <p>If you have any questions, concerns, or require further clarification, please feel free to reach out to our support team.</p>
        <p>© 2024 FoodSpot. All rights reserved.</p>
        <p>Respectfully,</p>
        <p>The FoodSpot Team</p>
    </div>
</div>
`
        }


        const emailResponse = await transporter.sendMail(mailOptions);

        return { data: true, message: "Email sent successfully", emailId: emailResponse.messageId };
    } catch (e) {
        return { data: false, message: "Server Erorr.Please try again!!!", erorr: e }
    }
}
export default OrderPlaceEmail;