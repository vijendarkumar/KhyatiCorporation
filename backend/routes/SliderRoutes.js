// routes/sliderRoutes.js
const express = require("express");
const multer = require("multer");
const path = require("path");
const Slider = require("../models/Slider.js");

const router = express.Router();

/* ===== MULTER CONFIG ===== */
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

// ✅ CREATE SLIDER (MAX 5 ONLY)
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const count = await Slider.countDocuments();
    if (count >= 5) {
      return res.status(400).json({ message: "Maximum 5 sliders allowed" });
    }

    const slider = await Slider.create({
      title: req.body.title,
      image: `/uploads/${req.file.filename}`,
    });

    res.status(201).json(slider);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ✅ GET ALL SLIDERS (LIST)
router.get("/", async (req, res) => {
  try {
    const sliders = await Slider.find().sort({ createdAt: -1 });
    res.json(sliders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ✅ UPDATE SLIDER
router.put("/:id", upload.single("image"), async (req, res) => {
  try {
    const slider = await Slider.findById(req.params.id);
    if (!slider) return res.status(404).json({ message: "Not found" });

    slider.title = req.body.title;

    if (req.file) {
      slider.image = `/uploads/${req.file.filename}`;
    }

    await slider.save();
    res.json(slider);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ✅ DELETE SLIDER
router.delete("/:id", async (req, res) => {
  await Slider.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;
