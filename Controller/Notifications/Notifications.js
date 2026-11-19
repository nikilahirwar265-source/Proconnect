const User = require("../../models/User");
const { messaging } = require("../../utils/firebaseAdmin");



// test-push notification api
module.exports.testPushNotification = async (req, res) => {
    try {
        const { token } = req.body;
        console.log(token);

        if (!token) {
            return res.status(400).json({
                success: false,
                message: "FCM token is required"
            });
        }

        const messageId = await messaging.send({
            token,
            notification: {
                title: "Test Notification",
                body: `Test notification sent at ${new Date().toLocaleTimeString()}`
            },
            webpush: {
                notification: {
                    icon: "/favicon.ico",
                    tag: `test-${Date.now()}`,
                    renotify: true
                }
            }
        });;

        return res.status(200).json({
            success: true,
            message: "Push notification sent successfully",
            messageId
        });
    } catch (error) {
        console.error("FCM Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to send push notification",
            error: error.message
        });
    }
}


// register-token api
module.exports.registerToken = async (req, res) => {
    try {
        // Check whether the user is logged in
        if (!req.isAuthenticated || !req.isAuthenticated() || !req.user) {
            return res.status(401).json({
                success: false,
                message: "Please log in first"
            });
        }

        const { token } = req.body;

        if (!token) {
            return res.status(400).json({
                success: false,
                message: "FCM token is required"
            });
        }

        // Save the token without adding duplicates
        const user = await User.findByIdAndUpdate(
            req.user._id,
            { $addToSet: { fcmTokens: token } },
            { runValidators: true }
        );
        console.log(user);

        return res.status(200).json({
            success: true,
            message: "FCM token registered successfully"
        });
    } catch (error) {
        console.error("Register FCM token error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to register FCM token"
        });
    }
}