const mongoose = require("mongoose");

const ItemSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  itemName: String,
  description: String,
  type: {
    type: String,
    enum: ["Lost", "Found"],
  },
  location: String,
  date: Date,
  contactInfo: String,
});

module.exports = mongoose.model("Item", ItemSchema);