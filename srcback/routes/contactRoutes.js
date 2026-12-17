const express = require("express");
const Contact = require("../models/Contact");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, async (req, res, next) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ message: "Please fill in all contact fields" });
    }

    await Contact.create({ user: req.user._id, name, email, message });
    res.status(201).json({ message: "Your message has been sent successfully" });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
