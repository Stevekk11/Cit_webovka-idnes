const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
const DEFAULT_LIMIT = 50;
const MAX_LIMIT = 200;

app.use(express.json());
app.use(cors());
app.use(express.static("public"));

const postSchema = new mongoose.Schema({
  headline: String,
  content: String,
  createdDate: {type: Date, default: Date.now}
});
postSchema.index({createdDate: -1});

const Post = mongoose.model("Post", postSchema, "news");

app.get("/api/posts", async (req, res) => {
  try {
    const rawLimit = Number.parseInt(req.query.limit, 10);
    const limit = Number.isFinite(rawLimit)
        ? Math.min(Math.max(rawLimit, 1), MAX_LIMIT)
        : DEFAULT_LIMIT;

    const query = Post.find().sort({createdDate: -1}).limit(limit).lean();
    if (typeof query.allowDiskUse === "function") {
      query.allowDiskUse(true);
    }

    const posts = await query;
    res.json(posts);
  } catch (err) {
    console.error("❌ Chyba při načítání příspěvků:", err);
    res.status(500).json({error: "Nepodařilo se načíst příspěvky."});
  }
});

const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Připojeno k MongoDB");

    await Post.syncIndexes();
    console.log("✅ Mongo indexy připraveny");

    app.listen(PORT, () => console.log(`🌍 Server běží na portu ${PORT}`));
  } catch (err) {
    console.error("❌ Chyba při startu serveru:", err);
    process.exit(1);
  }
}

startServer();
