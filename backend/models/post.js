const mongoose = require('mongoose');

// backend/models/post.js
const postSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  image: { type: String },
  author: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  tags: [{ type: String }],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
  // slug: { type: String, unique: true }   <-- شيله لو مش محتاجه
});


// تحديث الـ updatedAt تلقائي عند تعديل البوست
postSchema.pre("save", function () {
  this.updatedAt = Date.now();
});


module.exports = mongoose.model('Post', postSchema);
