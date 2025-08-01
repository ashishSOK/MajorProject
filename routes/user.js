const express = require("express");
const router = require("express").Router();
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync");
const passport = require("passport");
const {saveRedirectUrl} = require("../middleware.js");

const userController = require("../controllers/users.js");


router.get("/signup", userController.renderSignUpForm);

router.post("/signup", wrapAsync(userController.signUp));

router.post("/login" ,saveRedirectUrl, passport.authenticate("local", 
    {failureRedirect : '/login', failureFlash : true}),
    userController.login);

router.get("/login" ,userController.renderLoginForm );

router.get("/logout" , userController.logOut);

module.exports = router;
