const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema(
  {
    Logo: String,

    mobile1: String,
    mobile2: String,

    email: String,
    whatsapp: String,

    instagram: String,
    facebook: String,

    location: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Contact", contactSchema);
