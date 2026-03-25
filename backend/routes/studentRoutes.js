const express = require("express");
const router = express.Router();
const Internship = require("../models/Internship");
const verifyToken = require("../middleware/verifyToken");
const allowRoles = require("../middleware/allowRoles");
const User = require("../models/User");
const Application = require("../models/Application");

/* 🎓 APPLY FOR INTERNSHIP */
router.post(
  "/apply/:id",
  verifyToken,
  allowRoles("student"),
  async (req, res) => {
    try {
      const internshipId = req.params.id;

      // Check if already applied
      const existingApplication = await Application.findOne({
        studentId: req.user.id,
        internshipId: internshipId,
      });

      if (existingApplication) {
        return res.status(400).json({ message: "Already applied" });
      }

      // Create new application
      const application = await Application.create({
        studentId: req.user.id,
        internshipId: internshipId,
      });

      res.json({
        message: "Applied successfully",
        application,
      });

    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);


// UPDATE STUDENT PROFILE 
router.put(
  "/profile",
  verifyToken,
  allowRoles("student"),
  async (req, res) => {
    try {
      const updatedUser = await User.findByIdAndUpdate(
        req.user.id,
        req.body,
        { new: true }
      );

      res.json({ message: "Profile updated", user: updatedUser });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);

/* 🎓 STUDENT DASHBOARD – VIEW INTERNSHIPS */
router.get(
  "/dashboard",
  verifyToken,
  allowRoles("student"),
  async (req, res) => {
    try {
      const internships = await Internship.find();
      res.json(internships);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);

module.exports = router;
