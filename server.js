const express = require("express");
const app = express();

app.use(express.json());
app.use(express.static(__dirname));

let posts = [];

// ➕ Add Post
app.post("/addPost", (req, res) => {
  const post = {
    id: Date.now(),
    text: req.body.text,
    likes: 0,
    comments: []
  };

  posts.unshift(post);
  res.json(post);
});

// 📥 Get Posts
app.get("/getPosts", (req, res) => {
  res.json(posts);
});

// ❤️ Like Post
app.post("/like/:id", (req, res) => {
  const post = posts.find(p => p.id == req.params.id);
  if (post) post.likes++;
  res.json(post);
});

// 💬 Add Comment
app.post("/comment/:id", (req, res) => {
  const post = posts.find(p => p.id == req.params.id);
  if (post) post.comments.push(req.body.comment);
  res.json(post);
});

// 🚀 Start Server
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});