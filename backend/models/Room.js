const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema({
  title: String,
  location: String,
  price: Number,
  image: String,
  latitude: Number,
  longitude: Number,
});

module.exports = mongoose.model("Room", roomSchema);