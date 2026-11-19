const nodemailer = require("nodemailer");

// Gmail ke saath connection banana.
const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});


module.exports = transporter;