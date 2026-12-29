import express from "express";
import { protect } from "../middlewares/authMiddleware.js";
import {
  generatePost,
  getGenerations,
  getPosts,
  getSchedulerSongs,
  saveSongs,
  schedulePost,
  searchSongs,
} from "../controllers/postController.js";
import { upload } from "../config/multer.js";

const postRouter = express.Router();

postRouter.get("/", protect, getPosts);
postRouter.get("/generations", protect, getGenerations);
postRouter.get("/songs", protect, getSchedulerSongs);
postRouter.get("/songs/search", protect, searchSongs);
postRouter.post("/generations/songs", protect, saveSongs);
postRouter.post("/", protect, upload.single("media"), schedulePost);
postRouter.post("/generate", protect, generatePost);

export default postRouter;
