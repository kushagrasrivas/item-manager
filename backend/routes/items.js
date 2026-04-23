const express = require("express");
const router = express.Router();
const Item = require("../models/Item");
const authMiddleware = require("../middleware/authMiddleware");
// ➕ Add item
router.post("/", authMiddleware, async (req, res) => {
  const item = new Item({
    ...req.body,
    userId: req.user.userId,
  });

  await item.save();
  res.json(item);
});

// 📥 Get all items
router.get("/", async (req, res) => {
  const items = await Item.find().sort({ date: -1 });
  res.json(items);
});

// 🔍 Get by ID
router.get("/api/items/:id", async (req, res) => {
  const item = await Item.findById(req.params.id);
  res.json(item);
});

// ✏️ Update
router.put("/:id", authMiddleware, async (req, res) => {
  const item = await Item.findById(req.params.id);

  if (item.userId.toString() !== req.user.userId)
    return res.status(401).json({ msg: "Unauthorized" });

  Object.assign(item, req.body);
  await item.save();
  res.json(item);
});

// ❌ Delete
router.delete("/:id", authMiddleware, async (req, res) => {
  const item = await Item.findById(req.params.id);

  if (item.userId.toString() !== req.user.userId)
    return res.status(401).json({ msg: "Unauthorized" });

  await item.deleteOne();
  res.json({ msg: "Deleted" });
});

// 🔍 Search
router.get("/search", async (req, res) => {
  const { name } = req.query;

  const items = await Item.find({
    itemName: { $regex: name, $options: "i" },
  });

  res.json(items);
});

module.exports = router;