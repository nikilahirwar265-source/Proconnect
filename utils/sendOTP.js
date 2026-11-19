const transporter = require('../config/mail');

// Email bhejna

async function sendOTP(email, otp) {
    try {
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: email,
            subject: "Email Verification OTP",
            html: `
                <h2>Email Verification</h2>
                <p>Your OTP is <strong>${otp}</strong></p>
                <p>This OTP is valid for 5 minutes.</p>
            `
        };

        await transporter.sendMail(mailOptions).then((data) => {
            console.log("OTP send Successfully");

        }).catch((err) => {
            console.log(err);
            console.log("Failed to send OTP")
        });



    } catch (err) {
        console.log("error detected");
        console.log(err);
        throw new Error("Failed to send OTP");
    }
}

module.exports = { sendOTP };