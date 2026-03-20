const express = require("express");
const multer = require("multer");
const path = require("path");
const Contact = require("../models/Contact");

const router = express.Router();

/* ---------- MULTER SETUP ---------- */
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../uploads"));
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

/* =================================================
   CREATE CONTACT (ONLY ONE TIME)
================================================= */
router.post(
  "/",
  upload.fields([{ name: "Logo", maxCount: 1 }]),
  async (req, res) => {
    try {
      const alreadyExist = await Contact.findOne();
      if (alreadyExist) {
        return res
          .status(400)
          .json({ message: "Contact already exists. Use UPDATE." });
      }

      const data = {
        mobile1: req.body.mobile1,
        mobile2: req.body.mobile2,
        email: req.body.email,
        whatsapp: req.body.whatsapp,
        instagram: req.body.instagram,
        facebook: req.body.facebook,
        location: req.body.location,
      };

      if (req.files?.Logo) {
        data.Logo = "/uploads/" + req.files.Logo.filename;
      }

      const contact = await Contact.create(data);
      res.status(201).json(contact);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
);

/* =================================================
   UPDATE CONTACT (MULTIPLE TIMES)
================================================= */
router.put(
  "/:id",
  upload.fields([{ name: "Logo", maxCount: 1 }]),
  async (req, res) => {
    try {
      const data = {
        mobile1: req.body.mobile1,
        mobile2: req.body.mobile2,
        email: req.body.email,
        whatsapp: req.body.whatsapp,
        instagram: req.body.instagram,
        facebook: req.body.facebook,
        location: req.body.location,
      };

      if (req.files?.Logo) {
        data.Logo = "/uploads/" + req.files.Logo.filename;
      }

      const updated = await Contact.findByIdAndUpdate(
        req.params.id,
        data,
        { new: true }
      );

      res.json(updated);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
);

/* =================================================
   GET CONTACT (SINGLE)
================================================= */
router.get("/", async (req, res) => {
  try {
    const contact = await Contact.findOne();
    res.json(contact);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
