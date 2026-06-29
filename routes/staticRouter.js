const express=require("express");
const router=express.Router();
const URL=require("../models/url");

function isDatabaseUnavailableError(error) {
    return error?.name === "MongooseServerSelectionError" ||
        error?.name === "MongoServerSelectionError" ||
        error?.code === "ECONNREFUSED" ||
        error?.message?.includes("ECONNREFUSED");
}

router.get("/",async (req,res)=>{
    if(!req.user) return res.redirect('/login')
    try {
        const allUrls=await URL.find({createdBy:req.user._id});
        return res.render("home",{
            urls:allUrls,
        });
    } catch (error) {
        if (isDatabaseUnavailableError(error)) {
            return res.status(503).render("home", { urls: [], error: "Database unavailable. Please start MongoDB." });
        }
        throw error;
    }
});

router.get("/signup",(req,res)=>{
    return res.render("signup");
});

router.get("/login",(req,res)=>{
    return res.render("login");
});
module.exports=router;