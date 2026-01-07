import mongoose from "mongoose";

const UrlSchema = new mongoose.Schema({
    longUrl: {type: String, required: true},
    shorturl: {type: String, unique: true},
    createdAt: { type: Date}
})

export const UrlModel = mongoose.model("url", UrlSchema);