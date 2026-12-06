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

// add user Skills
router.post("/addSkills", controller.addSkills);

// show userSkills
router.post("/showUserSkills", controller.showUserSkills);

// user skills delete
router.delete("/userSkillDelete", controller.userSkillDestroy);


//

module.exports = router;