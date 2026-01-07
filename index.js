import express from "express";
import mongoose from "mongoose";
import { UrlRouter } from "./routes/url.js";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(express.json());


mongoose.connect(process.env.MONGO_URI).then(() => {
    console.log("DB Connected");
})

app.use("/url", UrlRouter);

app.listen(3001, () => {
    console.log("Server started on port 3001");
})