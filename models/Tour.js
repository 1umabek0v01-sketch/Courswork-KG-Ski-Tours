const mongoose = require("mongoose");

const tourSchema = new mongoose.Schema({
  title: String,
  resort: String,
  price: Number,
  days: Number,
  image: String,
  description: String,
  services: [String],
  location: String
});

module.exports = mongoose.model("Tour", tourSchema);