const express = require('express');
const router = express.Router();


const controller = require('../../Controller/Authentications/Signup.js');


router.post('/signup', controller.signup);

router.post('/getOtp', controller.getOtp);

router.post("/userSignup", controller.userSignup);

router.get("/checkLogin", controller.checkLogin);

router.post("/login", controller.login);

router.post("/logout", controller.logout);


module.exports = router;