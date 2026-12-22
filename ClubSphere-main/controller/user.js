const express = require("express");
const router = express.Router();
const User = require("../Modals/User.js");


module.exports.signupform=(req,res)=>{
    res.render("User/signup.ejs");

}

module.exports.signUpUser =async(req,res,next)=>{
    try{
        const { username, email, password } = req.body;
        const newUser = new User({ username, email });
        await User.register(newUser, password);
        req.flash("success", "Welcome to ClubSphere! Your account has been created.");
        res.redirect("/listings");
        
    } catch(e) {
        console.log(e);
        req.flash("error", "Unable to create your account. Please try a different username or email.");
        res.redirect("/signup");
    }
}


module.exports.loginUserForm=(req,res)=>{
    res.render("User/login.ejs");
}

module.exports.autoLoginRedirection=(req,res)=>{
        req.flash("success", `Welcome back, ${req.user.username}!`);
        res.redirect("/listings");
    }


module.exports.logout=(req,res,next)=>{
    req.logout((err)=>{
        if(err){
            return next(err);
        }
        req.flash("success", "You have been logged out.");
        res.redirect("/listings");
    })
}