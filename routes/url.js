import {Router} from "express";
import { nanoid } from "nanoid";
import { UrlModel } from "../models/url.js";

const router = Router();

router.post("/", async (req, res) => {
    const longUrl = req.body.url;
    if(!longUrl) res.status(400).json({error: "URL must not be empty!"});

    const shorturl =  `http://localhost:3001/url/${nanoid(7)}`;
    const createdAt = Date.now();
    
    const url = new UrlModel({
        longUrl, shorturl, createdAt
    });
    await url.save();
     res.status(201).json(url);

})

router.get("/:id", async (req, res) => {
    const suffix = req.params.id;
    const u = `http://localhost:3001/url/${suffix}`
    const url = await UrlModel.findOne({shorturl: u});
    //const longUrl = url.longUrl;
    if(!url) return res.status(404).json({error: "Url not found!"})
        console.log(url.longUrl);
   // return res.status(200).json(url)
    res.redirect(url.longUrl);

})


export {router as UrlRouter}