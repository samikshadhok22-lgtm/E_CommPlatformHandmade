const mongoose = require("mongoose");

const ArtisanSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Artisan", ArtisanSchema);
