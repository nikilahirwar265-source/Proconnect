const UserProfile = require('../../models/userProfile');
const Notification = require('../../models/Notifications');

//User-Invitations api
module.exports.userInvitations = async (req, res, next) => {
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
        const currentProfile = await UserProfile.findOne({ profileOwner: loggedInUserId });
        const userData = await Notification.find({ recipient: currentProfile._id }).populate("sender");
        res.status(200).json({
            success: true,
            userData: userData

        });

    } catch (err) {
        console.log(err);
        res.status(500).json({
            success: true,
            message: "internal server error"

        });
    }
}

//user ignore api
module.exports.Ignore = async (req, res, next) => {
    try {
        const { userId } = req.body;
        // remove data
        await Notification.findByIdAndDelete({ _id: userId });
        res.status(200).json({
            success: true,
            message: "successully Ignored"

        });

    } catch (err) {
        console.log(err);
        res.status(500).json({
            success: true,
            message: "internal server error"

        });


    }

}
