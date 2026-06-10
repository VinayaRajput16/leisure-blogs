import { createPost, fetchPosts, deletePost, getPost, updatePost } from "../controllers/postController.js";
import express from "express";

const router = express.Router();

router.post("/", createPost);
router.get("/", fetchPosts);
router.delete("/:id", deletePost);
router.get("/:id", getPost);
router.put("/:id", updatePost);

export default router;