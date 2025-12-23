import express from "express";
import multer from "multer";
import { addSong, getSongs } from "../controllers/songController.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/add", upload.fields([
  { name: "cover", maxCount: 1 },
  { name: "audio", maxCount: 1 },
]), addSong);

router.get("/", getSongs);

export default router;
