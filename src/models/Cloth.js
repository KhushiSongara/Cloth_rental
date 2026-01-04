const mongoose = require("mongoose");

const clothSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: {
      type: String,
      enum: ["Traditional", "Formal", "Casual", "Party Wear"],
      required: true,
    },
    size: { type: String, required: true },
    rentPerDay: { type: Number, required: true },
    color: { type: String },
    brand: { type: String },
    availabilityStatus: {
      type: String,
      enum: ["Available", "Rented"],
      default: "Available",
    },
    images: [{ type: String }],
    listedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    rentedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Cloth", clothSchema);
