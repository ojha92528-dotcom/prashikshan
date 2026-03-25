const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const studentRoutes = require("./routes/studentRoutes");
const industryRoutes = require("./routes/industryRoutes");
const facultyRoutes = require("./routes/facultyRoutes");

const app = express();

/* MIDDLEWARE */
app.use(cors());
app.use(express.json());

/* DATABASE */
mongoose
  .connect("mongodb://127.0.0.1:27017/prashikshan")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log(err));

/* ROUTES */
app.use("/api/auth", authRoutes);
app.use("/api/student", studentRoutes);
app.use("/api/industry", industryRoutes);
app.use("/api/faculty", facultyRoutes);
app.use("/api/student", require("./routes/studentRoutes"));

/* TEST ROUTE */
app.get("/", (req, res) => {
  res.send("Prashikshan Backend Running 🚀");
});

/* SERVER */
app.listen(5000, () => {
  console.log("🚀 Server started on port 5000");
});
