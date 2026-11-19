const express = require('express');
const router = express.Router();
const controller = require("../../Controller/Networks/UserInvitations.js");

// userInvitations route
router.post('/', controller.userInvitations);

// user Ignore route
router.delete("/Ignore", controller.Ignore);

module.exports = router;