import mongoose from "mongoose";

export const connectDb = async () =>{
    try {
        const connect = await mongoose.connect(process.env.MONGO_URI)
        console.log("Database Connectiopn Successfull!!!");
        
    } catch (error) {
        console.log("Error connecting to MongoDb",error.message);
        process.exit(1) // 1--> Failure 0-->Success

    }
}