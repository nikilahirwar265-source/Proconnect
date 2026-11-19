const UserProfile = require('../../models/userProfile');
const Notification = require('../../models/Notifications');
const { getIO } = require('../../Socket.io/socket');
const User = require("../../models/User");
const { messaging } = require("../../utils/firebaseAdmin");
const Notifications = require('../../models/Notifications');

// show reCommeneded Users api
module.exports.showRecommendedUsers = async (req, res, next) => {
    try {

        // Logged-in user ki User ID
        const loggedInUserId = req.user?._id;

        if (!loggedInUserId) {
            return res.status(401).json({
                success: false,
                message: "Please login first"
            });
        }
        // Logged-in user ki profile find karein
        const currentProfile = await UserProfile.findOne({ profileOwner: loggedInUserId }).populate(["following"]);

        const usersData = await UserProfile.find({}).populate("profileOwner");

        res.status(200).json({
            success: true,
            usersData: usersData,
            currentProfile: currentProfile

        });


    } catch (err) {
        console.log(err);
        res.status(500).json({
            success: false,
            message: "internal server error 500"

        });
    }
}

// follow Button api
module.exports.Follow = async (req, res) => {
    try {

        // Jis profile ko follow karna hai
        const { targetProfileId } = req.body;
        // Logged-in user ki User ID
        const loggedInUserId = req.user?._id;

        if (!loggedInUserId) {
            return res.status(401).json({
                success: false,
                message: "Please login first"
            });
        }
        // Logged-in user ki profile find karein
        const currentProfile = await UserProfile.findOne({ profileOwner: loggedInUserId }).populate("profileOwner");

        const targetProfile = await UserProfile.findOne({ profileOwner: targetProfileId });

        if (!currentProfile || !targetProfile) {
            return res.status(404).json({
                success: false,
                message: "Profile not found"
            });
        }

        // Khud ko follow karne se rokein
        if (currentProfile._id.toString() === targetProfile._id.toString()) {
            return res.status(400).json({
                success: false,
                message: "You cannot follow yourself"
            });
        }

        // Duplicate follow se rokein
        if (currentProfile.following.some(id => id.toString() === targetProfile._id.toString())) {
            return res.status(400).json({
                success: false,
                message: "Already following this user"
            });
        }

        // Following aur followers update karein
        await UserProfile.findByIdAndUpdate(currentProfile._id, { $addToSet: { following: targetProfile._id } });

        await UserProfile.findByIdAndUpdate(targetProfile._id, { $addToSet: { followers: currentProfile._id } });

        // Notification database mein save karein
        const notification = await Notification.create({
            recipient: targetProfile._id,
            sender: currentProfile._id,
            senderName: currentProfile.profileOwner?.username,
            type: "follow",
            message: "Someone started following you!"
        });

        await notification.save();
        // console.log(notification);
        // console.log("Recipient ID:", targetProfile._id);

        // getIO()
        //     .to(`user:${targetProfile._id.toString()}`)
        //     .emit("newNotification", notification);

        // push notification phone or desktop
        // const recipientU = await User.findById(
        //     targetProfile.profileOwner
        // ).select("fcmTokens");
        const recipientUser = await User.findById({ _id: targetProfileId });
        // console.log(recipientUser);

        const tokens = recipientUser?.fcmTokens || [];
        console.log(tokens);
        console.log("this token is networks.js");
        if (tokens.length > 0) {
            const result = await messaging.sendEachForMulticast({
                tokens,

                notification: {
                    title: "New Follower",
                    body: "Someone started following you!"
                },

                data: {
                    title: "New Follower",
                    body: "Someone started following you!",
                    type: "follow",
                    notificationId: notification._id.toString()
                },

                webpush: {
                    notification: {
                        icon: "/favicon.ico"
                    }
                }
            });

            console.log(
                "Push notifications sent:",
                result.successCount,
                "Failed:",
                result.failureCount
            );
        } else {
            console.log("Recipient has no registered FCM tokens");
        }


        return res.status(200).json({
            success: true,
            message: "User followed successfully"
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
}

// Follow Back api
module.exports.followBack = async (req, res, next) => {
    try {
        // jis profile ko followback dena hai
        const { senderId, userId } = req.body;
        // Logged-in user ki User ID
        const loggedInUserId = req.user?._id;

        if (!loggedInUserId) {
            return res.status(401).json({
                success: false,
                message: "Please login first"
            });
        }
        await Notification.findByIdAndDelete({ _id: userId });
        // Logged-in user ki profile find karein
        const currentProfile = await UserProfile.findOne({ profileOwner: loggedInUserId }).populate("profileOwner");

        const targetProfile = await UserProfile.findById({ _id: senderId });


        if (!currentProfile || !targetProfile) {
            return res.status(404).json({
                success: false,
                message: "Profile not found"
            });
        }

        // Khud ko follow karne se rokein
        if (currentProfile._id.toString() === targetProfile._id.toString()) {
            return res.status(400).json({
                success: false,
                message: "You cannot follow yourself"
            });
        }

        // Duplicate follow se rokein
        if (currentProfile.following.some(id => id.toString() === targetProfile._id.toString())) {
            return res.status(400).json({
                success: false,
                message: "Already following this user"
            });
        }

        // Following aur followers update karein
        await UserProfile.findByIdAndUpdate(currentProfile._id, { $addToSet: { following: targetProfile._id } });

        await UserProfile.findByIdAndUpdate(targetProfile._id, { $addToSet: { followers: currentProfile._id } });

        // Notification database mein save karein
        const notification = await Notification.create({
            recipient: targetProfile._id,
            sender: currentProfile._id,
            senderName: currentProfile.profileOwner?.username,
            type: "followBack",
            message: "Accepted follow Request"
        });

        await notification.save();
        res.status(200).json({
            success: true,
            message: "Successfully Accepted Invitation"

        });

        const recipientUser = await User.findById({ _id: targetProfile._id });
        // console.log(recipientUser);

        const tokens = recipientUser?.fcmTokens || [];
        console.log(tokens);
        console.log("this token is networks.js");
        if (tokens.length > 0) {
            const result = await messaging.sendEachForMulticast({
                tokens,

                notification: {
                    title: "Accpted Follow Request",
                    body: `${currentProfile.profileOwner?.username} Accepted follow Request`
                },

                data: {
                    title: "Accpted Follow Request",
                    body: `${currentProfile.profileOwner?.username} Accepted follow Request`,
                    type: "follow",
                    notificationId: notification._id.toString()
                },

                webpush: {
                    notification: {
                        icon: "/favicon.ico"
                    }
                }
            });

            console.log(
                "Push notifications sent:",
                result.successCount,
                "Failed:",
                result.failureCount
            );
        } else {
            console.log("Recipient has no registered FCM tokens");
        }


    } catch (err) {
        console.log(err);
        res.status(500).json({
            success: true,
            message: "Server Internal error"

        });

    }

}