
const User = require('../../models/User.js');
const OTP = require('../../models/otp.js');
const otpGenerator = require('otp-generator');
const { sendOTP } = require('../../utils/sendOTP.js');
const passport = require('passport');


// singup 
module.exports.signup = async (req, res) => {
    const { email } = req.body;

    try {

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            console.log("email already registered");

            return res.status(409).json({
                message: "email already registered"
            })
        }

        const otp = otpGenerator.generate(6, {
            upperCaseAlphabets: false,
            lowerCaseAlphabets: false,
            specialChars: false,
            digits: true
        });

        const expiresAt = new Date(Date.now() + 1 * 60 * 1000);
        const result = await OTP.findOneAndUpdate({ email }, { email: email, otp: otp, expiresAt: expiresAt }, { upsert: true });
        console.log(result);
        console.log(otp);

        await sendOTP(email, otp);


        return res.status(200).json({
            success: true,
            message: "OTP send successfully"

        });

    } catch (err) {
        await OTP.deleteOne({ email });
        return res.status(500).json({
            success: false,
            message: "Failed to send OTP"
        });


    }

}


// otp code
module.exports.getOtp = async (req, res) => {
    try {
        const { email } = req.body;
        const data = await OTP.findOne({ email: email });

        res.json({ data: data });


    } catch (err) {

    }
}
// userSignup code 
module.exports.userSignup = async (req, res, next) => {
    try {
        const { username, password, email } = req.body;

        const user = new User({
            username,
            email
        });

        const registeredUser = await User.register(user, password);

        req.logIn(registeredUser, (err) => {

            if (err) {
                return next(err);
            }

            console.log("User successfully registered and logged in");

            return res.status(200).json({
                success: true,
                message: "User successfully registered and logged in",
                user: req.user
            });
        });

    } catch (err) {

        console.log(err);

        if (err.name === "UserExistsError") {
            return res.status(409).json({
                success: false,
                message: "User already exists"
            });
        }

        next(err);
    }
}

// checkLogin
module.exports.checkLogin = async (req, res) => {
    if (req.isAuthenticated()) {
        return res.json({
            loggedIn: true,
            user: req.user
        });
    }

    res.status(401).json({
        loggedIn: false,
        message: "User is not logged in"
    });
}

//Login
module.exports.login = async (req, res, next) => {
    passport.authenticate("local", (err, user, info) => {

        if (err) {
            return next(err);
        }

        if (!user) {
            console.log(user);
            return res.status(401).json({
                success: false,
                message: "Invalid username or password"
            });
        }

        req.logIn(user, (err) => {
            if (err) {
                return next(err);
            }

            return res.status(200).json({
                success: true,
                message: "Login successful",
                user: req.user
            });
        });

    })(req, res, next);
}

// logout 
module.exports.logout = async (req, res, next) => {

    req.logout((err) => {

        if (err) {
            return next(err);
        }

        return res.status(200).json({
            success: true,
            message: "User logout successfully"
        });
    });

}