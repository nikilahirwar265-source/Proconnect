const express = require('express');
const router = express.Router();
const controller = require("../../Controller/SearchBar/SearchBar.js");


// users Search route
router.post("/User", controller.usersSearch);


module.exports = router;