const express = require('express');
const router = express.Router();
const userProfile = require("../../models/userProfile.js");
const controller = require("../../Controller/userProfile/userProfile.js");



// userProfile data 
router.post("/", controller.showUserProfileData);

// headline edit or add  api
router.post("/headline", controller.Headline);

// userAbout edit or add  api
router.post("/About", controller.About);

router.post("/Educations", controller.addUserEducation);

router.patch("/Educations/Edit", controller.editUserEducation);

// show education data
router.post("/showEducations", controller.showUserEducations);

// delete education data 
router.delete("/deleteEducation", controller.deleteUserEducation);

//

module.exports = router;