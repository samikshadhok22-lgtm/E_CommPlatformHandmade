const express = require("express");
const Artisan = require("../models/Artisan");
const router = express.Router();

router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  const artisan = new Artisan({ name, email, password });
  await artisan.save();

  res.json({ message: "Artisan Registered Successfully" });
});

module.exports = router;
