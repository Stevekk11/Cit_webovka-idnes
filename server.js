const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static("public"));

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Připojeno k MongoDB"))
  .catch(err => console.error("❌ Chyba při připojení:", err));

const postSchema = new mongoose.Schema({
  title: String,
  content: String,
  date: { type: Date, default: Date.now }
});

const Post = mongoose.model("Post", postSchema);

app.get("/api/posts", async (req, res) => {
  const posts = await Post.find().sort({ date: -1 });
  res.json(posts);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🌍 Server běží na portu ${PORT}`));
