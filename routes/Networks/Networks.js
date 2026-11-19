const express = require('express');
const router = express.Router();
const UserProfile = require('../../models/userProfile');
const Notification = require('../../models/Notifications');
const { getIO } = require('../../Socket.io/socket');
const User = require("../../models/User");
const { messaging } = require("../../utils/firebaseAdmin");
const Notifications = require('../../models/Notifications');
const controller = require("../../Controller/Networks/Networks.js");

// show recommended users Network
router.post("/", controller.showRecommendedUsers);

// follow route
router.post("/follow", controller.Follow);

// folloback route
router.post("/followBack", controller.followBack);

module.exports = router;

