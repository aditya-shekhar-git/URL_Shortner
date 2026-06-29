const {v4:uuidv4}=require('uuid')
const User=require("../models/user");
const {setUser}=require("../service/auth");

function isDatabaseUnavailableError(error) {
    return error?.name === "MongooseServerSelectionError" ||
        error?.name === "MongoServerSelectionError" ||
        error?.code === "ECONNREFUSED" ||
        error?.message?.includes("ECONNREFUSED");
}

async function handleUserSignup(req,res){
    try {
        const {name,email,password}=req.body;
        await User.create({
            name,
            email,
            password,
        });
        return res.redirect("/login");
    } catch (error) {
        if (isDatabaseUnavailableError(error)) {
            return res.status(503).render("signup", { error: "Database unavailable. Please start MongoDB." });
        }
        console.error(error);
        return res.status(500).render("signup", { error: "Signup failed" });
    }
}

async function handleUserLogin(req,res){
    try {
        const {email,password}=req.body;
        const user=await User.findOne({email,password});
        if(!user) return res.render("login",{
            error:"Invalid Username or Password",
        });

        const sessionId=uuidv4();
        setUser(sessionId,user);
        res.cookie("uid", sessionId, {
         httpOnly: true
        });
        return res.redirect("/");
    } catch (error) {
        if (isDatabaseUnavailableError(error)) {
            return res.status(503).render("login", { error: "Database unavailable. Please start MongoDB." });
        }
        console.error(error);
        return res.status(500).render("login", { error: "Login failed" });
    }
}

module.exports={
    handleUserSignup,
    handleUserLogin,
};
