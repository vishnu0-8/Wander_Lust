const user=require("../models/user.js");


//render signup form
module.exports.renderSignupForm= (req,res)=>{
    res.render("users/signup.ejs")
};

// signup
module.exports.signup=async(req,res)=>{
    try{
        let {username,email,password}=req.body;
    const newUser=new user({email,username});
    const registereduser = await user.register(newUser,password);
    // console.log(registereduser);
    req.login(registereduser,(err)=>{
        if(err){
            return next(err);
        }
        req.flash("success","Welcome to Wanderlust")
        res.redirect("/listings");
    });
    
    }
    catch(e){
        req.flash("error","User Already Registered")
        res.redirect("/signup");
    }
}

// render login form
module.exports.renderLoginForm=(req,res)=>{
    res.render("users/login.ejs");
};

//login
module.exports.login=async(req,res)=>{
    req.flash("success","Welcome Back");
    let redirectUrl=res.locals.redirectUrl || "/listings";
    res.redirect(redirectUrl);
};

// logout
module.exports.logout=(req,res)=>{
    req.logout((err)=>{
        if(err){
           return next(err);
        }
        req.flash("success","You Are Logged Out")
        res.redirect("listings");
    })
};