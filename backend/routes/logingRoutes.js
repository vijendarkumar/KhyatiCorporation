const express = require("express");
const User = require("../models/User");

const router = express.Router();

/* ===== REGISTER ONLY ONE USER ===== */
router.post("/register", async (req, res) => {
  try {

    const { name, email, password } = req.body || {};

    if (!name || !email || !password) {
      return res.json({ message: "All fields required" });
    }

    const user = new User({ name, email, password });

    await user.save();

    res.json({
      success:true,
      message:"User Registered"
    });

  } catch (error) {
    res.status(500).json({
      success:false,
      message:error.message
    });
  }
});


/* ===== LOGIN USER ===== */
router.post("/login", async (req, res) => {
  try {

    const { email, password } = req.body;

    const user = await User.findOne({ email, password });

    if (!user) {
      return res.json({
        success:false,
        message:"Invalid Email or Password"
      });
    }

    res.json({
      success:true,
      message:"Login Successful",
      user
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/users", async (req, res) => {
  try {

    const users = await User.find();

    res.json(users);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

<<<<<<< HEAD
router.post("/logout", (req, res) => {
  res.json({
    success: true,
    message: "Logout Successful"
  });
});

=======
>>>>>>> abd292a00848f3886191ab7336477fb452bb7ae1
module.exports = router;