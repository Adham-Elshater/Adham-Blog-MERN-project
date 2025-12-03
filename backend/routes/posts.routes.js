const express = require("express");
const router = express.Router();
const Post = require("../models/post");
const { verifyToken } = require("../middleware/auth.middleware");
const asyncHandler = require("express-async-handler");

// Create post
router.post(
  "/",
  verifyToken,
  asyncHandler(async (req, res) => {
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({ error: "Title and content are required" });
    }

    const newPost = new Post({
      title,
      content,
      author: req.user.id,
    });

    const savedPost = await newPost.save();
    res.status(201).json(savedPost);
  })
);

// Get all posts
router.get(
  "/",
  asyncHandler(async (req, res) => {
    const posts = await Post.find().populate("author", "name email");
    res.json(posts);
  })
);

// Get one post
router.get(
  "/:id",
  asyncHandler(async (req, res) => {
    const post = await Post.findById(req.params.id).populate("author", "name email");
    if (!post) return res.status(404).json({ error: "Post not found" });
    res.json(post);
  })
);

// Update post
router.put(
  "/:id",
  verifyToken,
  asyncHandler(async (req, res) => {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: "Post not found" });

    // owner only
    if (post.author.toString() !== req.user.id && req.user.role !== "admin") {
      return res.status(403).json({ error: "Not allowed" });
    }

    post.title = req.body.title ?? post.title;
    post.content = req.body.content ?? post.content;

    const updated = await post.save();
    res.json(updated);
  })
);

// Delete post
router.delete(
  "/:id",
  verifyToken,
  asyncHandler(async (req, res) => {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: "Post not found" });

    if (post.author.toString() !== req.user.id && req.user.role !== "admin") {
      return res.status(403).json({ error: "Not allowed" });
    }

    await post.deleteOne();
    res.json({ message: "Post deleted successfully" });
  })
);

module.exports = router;
