import Song from "../models/Song.js";
import cloudinary from "../config/cloudinary.js";
import * as mm from "music-metadata";
import fs from "fs";

export const addSong = async (req, res) => {
    try {
        console.log("BODY:", req.body);
        console.log("FILES:", req.files);

        // console.log("ENV CHECK:");
        // console.log("CLOUD_NAME =", process.env.CLOUD_NAME);
        // console.log("CLOUD_API_KEY =", process.env.CLOUD_API_KEY);
        // console.log("CLOUD_API_SECRET =", process.env.CLOUD_API_SECRET);


        if (!req.files?.cover?.[0] || !req.files?.audio?.[0])
            return res.status(400).json({ message: "Files missing" });

        const coverUpload = await cloudinary.uploader.upload(req.files.cover[0].path, {
            resource_type: "image",
        });

        const audioUpload = await cloudinary.uploader.upload(req.files.audio[0].path, {
            resource_type: "auto", // automatically handle audio
        });

        const song = await Song.create({
            title: req.body.title,
            artist: req.body.artist,
            coverUrl: coverUpload.secure_url,
            audioUrl: audioUpload.secure_url,
        });

        res.status(201).json(song);
    } catch (err) {
        console.error("Error in addSong:", err);
        res.status(500).json({ message: err.message });
    }
};

export const getSongs = async (req, res) => {
    try {
        const songs = await Song.find().sort({ createdAt: -1 });
        res.json(songs);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
