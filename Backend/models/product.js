const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    price: { type: Number, required: true },
    description: { type: String, required: true },
    imageUrl: { type: String }, // optional, you can add file upload later
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
