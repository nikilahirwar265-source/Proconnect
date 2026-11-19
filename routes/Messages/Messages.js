
const express = require("express");
const router = express.Router();

const controller = require("../../Controller/Messages/Messages.js");

// send route
router.post("/send", controller.send);

// find userChat route
router.post("/userChats", controller.userChats);

// show all conversations routes
router.post("/showUsersConversations", controller.showUserConversations);

module.exports = router;
