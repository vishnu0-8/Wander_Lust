const express= require("express");
const router = express.Router();
const user=require("../models/user.js");
const wrapAsync= require("../utils/wrapAsync.js");
const passport=require("passport");
const {savedRedirectUrl}= require("../middleware.js");
const userController=require("../controllers/users.js")

router
.route("/signup")
.get(userController.renderSignupForm)   // signup form 
.post(wrapAsync(userController.signup));   //signup

router
.route("/login")                        //loginform
.get(userController.renderLoginForm)     //login
.post(
    savedRedirectUrl,
    passport.authenticate("local",{failureRedirect:'/login',failureFlash:true}),
    userController.login
)
// logout route 
router.get("/logout",userController.logout);

module.exports=router;