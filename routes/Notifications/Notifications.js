
const express = require("express");
const router = express.Router();
const User = require("../../models/User");
const { messaging } = require("../../utils/firebaseAdmin");

const controller = require("../../Controller/Notifications/Notifications.js");

// test-push notification route
router.post("/test-push", controller.testPushNotification);


// register-token route
router.post("/register-token", controller.registerToken);

module.exports = router;