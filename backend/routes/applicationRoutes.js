const express = require("express");
const router = express.Router();
const Application = require("../models/Application");
const { verifyToken, allowRoles } = require("../middleware/authMiddleware");

// 🎓 Student applies for internship
router.post(
  "/apply/:internshipId",
  verifyToken,
  allowRoles("student"),
  async (req, res) => {
    try {
      const existing = await Application.findOne({
        studentId: req.user.id,
        internshipId: req.params.internshipId
      });

      if (existing) {
        return res.status(400).json({ message: "Already applied" });
      }

      const application = new Application({
        studentId: req.user.id,
        internshipId: req.params.internshipId
      });

      await application.save();
      res.status(201).json({
        message: "Applied successfully",
        application
      });

    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);

// 🎓 Student views own applications
router.get(
  "/my-applications",
  verifyToken,
  allowRoles("student"),
  async (req, res) => {
    const applications = await Application.find({ studentId: req.user.id })
      .populate("internshipId", "title duration");

    res.json(applications);
  }
);

module.exports = router;
