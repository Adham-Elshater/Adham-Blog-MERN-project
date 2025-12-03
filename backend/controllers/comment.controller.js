const Comment = require('../models/comment');

exports.createComment = async (req, res) => {
  try {
    const comment = await Comment.create({
      text: req.body.text,
      post: req.params.postId,
      author: req.user.id
    });

    res.status(201).json(comment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getComments = async (req, res) => {
  try {
    const comments = await Comment.find({ post: req.params.postId })
      .populate("author", "name");

    res.json(comments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
