const express = require("express");
const multer = require("multer");
const path = require("path");
const Service = require("../models/Service");

const router = express.Router();

/* ===== MULTER CONFIG ===== */
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/"); // make sure this folder exists
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

/* ===== CREATE SERVICE ===== */
router.post("/", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Image is required" });
    }

    const service = await Service.create({
      title: req.body.title,
      paragraph: req.body.paragraph,
      image: `/uploads/${req.file.filename}`,
    });

    res.status(201).json(service);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* ===== GET ALL SERVICES ===== */
router.get("/", async (req, res) => {
  try {
    const services = await Service.find().sort({ createdAt: -1 });
    res.json(services);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* ===== UPDATE SERVICE ===== */
router.put("/:id", upload.single("image"), async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) return res.status(404).json({ message: "Service not found" });

    service.title = req.body.title;
    service.paragraph = req.body.paragraph;

    if (req.file) {
      service.image = `/uploads/${req.file.filename}`;
    }

    await service.save();
    res.json(service);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* ===== DELETE SERVICE ===== */
router.delete("/:id", async (req, res) => {
  try {
    await Service.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
