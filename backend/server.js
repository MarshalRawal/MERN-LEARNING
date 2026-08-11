import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
import authRouter from "./routes/authRoutes.js";
dotenv.config();
const app = express();
app.use(express.json())
app.use(cors());
app.use("/api/auth",authRouter);
const MongoConnection = process.env.MONGO_URI;
const PORT = process.env.PORT || 5000;
mongoose.connect(MongoConnection).then(()=>{
    console.log("Database Connected Successfully");
    app.listen(PORT,()=>{
        console.log(`Server is Connected on ${PORT}`);
    })
}).catch((error)=>{console.log(`Error: ${error.message}`);})
