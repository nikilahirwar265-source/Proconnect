const UserProfile = require('../../models/userProfile');

//visit-UserProfile api
module.exports.visitUserProfile = async (req, res, next) => {
    try {
        const { userProfileId } = req.body;
        // Logged-in user ki User ID
        const loggedInUserId = req.user?._id;

        if (!loggedInUserId) {
            return res.status(401).json({
                success: false,
                message: "Please login first"
            });
        }
        // Logged-in user ki profile find karein
        const currentProfile = await UserProfile.findOne({ profileOwner: loggedInUserId }).populate("profileOwner").populate(["following", "followers"]);


        const userData = await UserProfile.findById({ _id: userProfileId })
            .populate("profileOwner")
            .populate(['educations', 'posts']).populate({ path: "followers", populate: ({ path: "profileOwner" }) })
            .populate({ path: "following", populate: ({ path: "profileOwner" }) });

        res.status(200).json({
            success: true,
            userData: userData,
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