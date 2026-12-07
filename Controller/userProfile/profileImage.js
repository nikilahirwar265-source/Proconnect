const userProfile = require("../../models/userProfile");
const upload = require("../../config/multer");

// user Profile image api
module.exports.getProfileImage = async (req, res, next) => {
    try {
        const { userProfileId } = req.body;
        const userData = await userProfile.findById({ _id: userProfileId });
        const profileUrl = userData.profile_image.url;
        return res.status(200).json({
            success: true,
            profileUrl: profileUrl
        });


    } catch (err) {
        console.log(err);
        return res.status(500).json({
            success: false,
            message: "internal server error"
        });
    }
}

// add-Profile-Image api
module.exports.addProfileImage = upload.fields([
    {
        name: "selectedFile",
        maxCount: 1
    },
]),
    async (req, res, next) => {
        try {
            // console.log("selectedFile", req.files.selectedFile[0].path);
            // console.log(req.body.userProfileId);
            const url = req.files.selectedFile[0].path;
            const filename = req.files.selectedFile[0].filename;
            const userProfileId = req.body.userProfileId;
            const userData = await userProfile.findByIdAndUpdate({ _id: userProfileId },
                { profile_image: { url: url, public_id: filename } });
            const data = await userProfile.findById({ _id: userProfileId });
            return res.status(200).json({
                success: true,
                userData: data
            });

        } catch (err) {
            console.log(err)
            return res.status(500).json({
                success: false,
                message: "internal server error"
            });
        }
    }

//get Background image api
module.exports.getBackgroundImage = async (req, res, next) => {
    try {
        const { userProfileId } = req.body;
        const userData = await userProfile.findById({ _id: userProfileId });
        const bgProfileUrl = userData.bg_image.url;
        return res.status(200).json({
            success: true,
            profileUrl: bgProfileUrl
        });


    } catch (err) {
        console.log(err);
        return res.status(500).json({
            success: false,
            message: "internal server error"
        });
    }
}

// add Background-image api
module.exports.addBackgroundImage = upload.fields([
    {
        name: "selectedFile",
        maxCount: 1
    },
]),
    async (req, res, next) => {
        try {
            console.log("selectedFile", req.files.selectedFile[0].path);
            console.log(req.body.userProfileId);
            const url = req.files.selectedFile[0].path;
            const filename = req.files.selectedFile[0].filename;
            const userProfileId = req.body.userProfileId;
            const userData = await userProfile.findByIdAndUpdate({ _id: userProfileId },
                { bg_image: { url: url, public_id: filename } });
            const data = await userProfile.findById({ _id: userProfileId });
            return res.status(200).json({
                success: true,
                userData: data
            });

        } catch (err) {
            console.log(err);
            return res.status(500).json({
                success: false,
                message: "internal server error"
            });
        }
    }