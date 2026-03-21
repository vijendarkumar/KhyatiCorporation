const express = require("express");
const multer = require("multer");
const path = require("path");
const About = require("../models/About");

const router = express.Router();

/* ===== MULTER CONFIG ===== */
const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

/* ===== GET ABOUT (SINGLE) ===== */
router.get("/", async (req, res) => {
  try {
    const about = await About.findOne();
    res.json(about);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* ===== CREATE / UPDATE ABOUT + IMAGE ===== */
router.post("/", upload.single("image"), async (req, res) => {
  try {
    let about = await About.findOne();

    const imageUrl = req.file
      ? `/uploads/${req.file.filename}`
      : about?.image;

    if (about) {
      about.heading = req.body.heading;
      about.paragraph = req.body.paragraph;
      about.image = imageUrl;
      await about.save();
      return res.json(about);
    }

    const newAbout = await About.create({
      heading: req.body.heading,
      paragraph: req.body.paragraph,
      image: imageUrl,
    });

    res.status(201).json(newAbout);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});



module.exports = router;
