const {nanoid}=require("nanoid")
const URLModel=require("../models/url")

function isDatabaseUnavailableError(error) {
    return error?.name === "MongooseServerSelectionError" ||
        error?.name === "MongoServerSelectionError" ||
        error?.code === "ECONNREFUSED" ||
        error?.message?.includes("ECONNREFUSED");
}

async function handleGenerateNewShortUrl(req,res) {
    const body=req.body;
    if(!body.url) return res.status(400).json({error:"url is required"})

    let redirectURL=body.url.trim();

    if(!/^https?:\/\//i.test(redirectURL)){
        redirectURL=`https://${redirectURL}`;
    }

    try{
        new global.URL(redirectURL);
    }catch{
        return res.status(400).json({error:"Valid URL is required"});
    }

    try {
        const shortID=nanoid(8);

        await URLModel.create({
            shortID:shortID,
            redirectURL:redirectURL,
            visitHistory:[],
            createdBy:req.user._id,
        });

        const allUrls=await URLModel.find({});
        
        return res.render("home",{
            id:shortID,
            urls:allUrls,
        })
    } catch (error) {
        if (isDatabaseUnavailableError(error)) {
            return res.status(503).json({error:"Database unavailable. Please start MongoDB."});
        }
        console.error(error);
        return res.status(500).json({error:"Something went wrong"});
    }
}

async function handleGetAnalytics (req,res){
    try {
        const shortID=req.params.shortID;
        const result=await URLModel.findOne({shortID});
        if(!result) return res.status(404).json({error:"Short URL not found"});

        return res.json({totalClicks:result.visitHistory.length,analytics:result.visitHistory,});
    } catch (error) {
        if (isDatabaseUnavailableError(error)) {
            return res.status(503).json({error:"Database unavailable. Please start MongoDB."});
        }
        console.error(error);
        return res.status(500).json({error:"Something went wrong"});
    }
}
module.exports={
    handleGenerateNewShortUrl,
    handleGetAnalytics,
}
