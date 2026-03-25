const express = require("express");
const router = express.Router();
const Internship = require("../models/Internship");
const verifyToken = require("../middleware/verifyToken");
const allowRoles = require("../middleware/allowRoles");
const Application = require("../models/Application");


/* 🏭 VIEW APPLICATIONS FOR A SPECIFIC INTERNSHIP */
router.get(
  "/applications/:internshipId",
  verifyToken,
  allowRoles("industry"),
  async (req, res) => {
    try {
      const applications = await Application.find({
        internshipId: req.params.internshipId,
      }).populate("studentId", "name email");

      res.json(applications);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);


/* ✅ CREATE INTERNSHIP */
router.post(
  "/internships",
  verifyToken,
  allowRoles("industry"),
  async (req, res) => {
    try {
      const internship = new Internship({
        title: req.body.title,
        description: req.body.description,
        skillsRequired: req.body.skillsRequired,
        duration: req.body.duration,
        industryId: req.user.id,
      });

      await internship.save();
      res.json({ message: "Internship created", internship });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);

/* ✅ GET INDUSTRY INTERNSHIPS */
router.get(
  "/internships",
  verifyToken,
  allowRoles("industry"),
  async (req, res) => {
    try {
      const internships = await Internship.find({
        industryId: req.user.id,
      });
      res.json(internships);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);

module.exports = router;
