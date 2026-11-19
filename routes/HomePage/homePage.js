
const express = require("express");
const router = express.Router();
const controller = require("../../Controller/HomePage/homePage.js");


// Home Page Route
router.post("/", controller.homePage);

// like Button route
router.post("/likePost", controller.likePost);

// Unlike Button route
router.post("/UnlikePost", controller.unLikePost);

// add Comments routes
router.post("/addComment", controller.addComment);

//Show comment routes
router.post("/showUserComment", controller.showUserComments);


module.exports = router;
