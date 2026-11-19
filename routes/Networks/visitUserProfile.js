const express = require('express');
const router = express.Router();
const controller = require("../../Controller/Networks/visitUserProfile.js");

// visitUserProfile route
router.post("/", controller.visitUserProfile);

module.exports = router;