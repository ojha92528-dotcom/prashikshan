const express = require("express");
const router = express.Router();
const Internship = require("../models/Internship");
const { verifyToken, allowRoles } = require("../middleware/authMiddleware");

// 🏭 Industry creates internship
router.post(
  "/create",
  verifyToken,
  allowRoles("industry"),
  async (req, res) => {
    try {
      const { title, description, skillsRequired, duration } = req.body;

      if (!title || !description || !skillsRequired || !duration) {
        return res.status(400).json({ message: "All fields are required" });
      }

      const internship = new Internship({
        title,
        description,
        skillsRequired,
        duration,
        industryId: req.user.id
      });

      await internship.save();
      res.status(201).json({
        message: "Internship created successfully",
        internship
      });

    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);

// 🎓 Student views all internships
router.get(
  "/all",
  verifyToken,
  allowRoles("student"),
  async (req, res) => {
    const internships = await Internship.find().populate("industryId", "name email");
    res.json(internships);
  }
);

module.exports = router;
