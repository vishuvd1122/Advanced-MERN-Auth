import express from "express"
import { connectDb } from "./db/connectDB.js";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js"


const app= express();
dotenv.config()

app.get("/test", (req,res)=>{
    res.send("Thus is the test route!!")
})

app.use("/auth",authRoutes)

app.listen(6969, ()=>{
    connectDb()
    console.log("Server is running on port 6969");
})


//rBzRFFzWLyETm8mv