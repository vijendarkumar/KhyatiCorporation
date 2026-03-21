const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const path = require("path");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

// STATIC FOLDER
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// TEST ROUTE
app.get("/", (req, res) => {
  res.send("Server Running 🚀");
});

// ABOUT ROUTES
app.use("/api/about", require("./routes/aboutRoutes"));
// slider ROUTES
app.use("/api/slider", require("./routes/sliderRoutes")); 
// Service routes
app.use("/api/service", require("./routes/serviceRoutes"));
// Gallery routes
app.use("/api/gallery", require("./routes/galleryRoutes"));
// contact routes
app.use("/api/contact", require("./routes/contactRoutes"));
// login routes
app.use("/api/", require("./routes/logingRoutes"));
// setting routes
app.use("/api/", require("./routes/settingRoutes"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`)
);
