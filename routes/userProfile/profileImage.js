const express = require('express');
const router = express.Router();
const userProfile = require("../../models/userProfile");
const upload = require("../../config/multer");

const controller = require("../../Controller/userProfile/profileImage.js");


// user Profile image route
router.post("/getProfileImage", controller.getProfileImage);

// add-Profile-Image route
// router.post('/addProfileImage', controller.addProfileImage);

router.post("/addProfileImage", upload.fields([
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
    });

// get Background image Data route
router.post("/backgroundImage", controller.getBackgroundImage);

// add Background-image route
// router.post('/addBackgroundImage', controller.addBackgroundImage)

router.post('/addBackgroundImage', upload.fields([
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
    })






module.exports = router;