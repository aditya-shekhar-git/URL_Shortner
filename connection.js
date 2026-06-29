const mongoose=require("mongoose");

async function connectToMongoDB(url) {
    try {
        await mongoose.connect(url, {
            serverSelectionTimeoutMS: 5000,
        });
    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
        throw error;
    }
}

module.exports={
    connectToMongoDB,
}