const express=require("express");
const path=require("path");
const cookieParser=require("cookie-parser");
const {restrictToLoggedinUserOnly,checkAuth}=require("./middlewares/auth");

const URL=require("./models/url");

const urlRoute=require("./routes/url");
const {connectToMongoDB}=require("./connection");
const staticRoute=require("./routes/staticRouter");
const userRoute=require('./routes/user');

const app=express();
const PORT=process.env.PORT || 8001;

connectToMongoDB('mongodb://localhost:27017/short-url').catch(() => {
    console.error("MongoDB is unavailable. Start MongoDB to enable URL storage.");
});

app.set("view engine","ejs");
app.set("views",path.resolve("./views"));

app.use(express.json())
app.use(express.urlencoded({extended:false}))
app.use(cookieParser());

// app.get('/:shortID',async(req,res)=>{
//     const shortID=req.params.shortID;
//     const entry=await URL.findOneAndUpdate({
//         shortID
//     },
//     {$push:{
//         visitHistory:{
//             timestamp:Date.now(),
//         },
//     }})
//     res.redirect(entry.redirectURL)
// })

// app.get("/test",async(req,res)=>{
//     const allUrls=await URL.find({});
//     return res.render("home",{
//         urls:allUrls,
//     });
// })

app.use('/url',restrictToLoggedinUserOnly,urlRoute);
app.use('/user',userRoute);
app.use('/',checkAuth,staticRoute);

// Handle GET request for short ID - must come after other routes.
app.get('/:shortID',async(req,res)=>{
    const shortID=req.params.shortID;
    const entry=await URL.findOneAndUpdate({
        shortID
    },
    {$push:{
        visitHistory:{
            timestamp:Date.now(),
        },
    }})
    if(!entry) return res.status(404).json({error:"Short URL not found"});
    res.redirect(entry.redirectURL)
})

app.listen(PORT,()=>console.log(`Server started at ${PORT}`));
