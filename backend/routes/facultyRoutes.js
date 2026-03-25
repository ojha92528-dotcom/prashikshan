const express = require("express");
const router = express.Router();
const Application = require("../models/Application");
const verifyToken = require("../middleware/verifyToken");
const allowRoles = require("../middleware/allowRoles");
const User = require("../models/User");

// 👨‍🏫 VIEW STUDENT PROFILE
router.get(
  "/student/:id",
  verifyToken,
  allowRoles("faculty"),
  async (req, res) => {
    try {
      const student = await User.findById(req.params.id).select(
        "-password"
      );
      res.json(student);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);

/*  FACULTY – VIEW ALL APPLICATIONS */
router.get(
  "/applications",
  verifyToken,
  allowRoles("faculty"),
  async (req, res) => {
    try {
      const applications = await Application.find()
        .populate("studentId", "name email")
        .populate("internshipId", "title");

      res.json(applications);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);

/*  FACULTY – APPROVE / REJECT */
router.put(
  "/applications/:id",
  verifyToken,
  allowRoles("faculty"),
  async (req, res) => {
    try {
      const application = await Application.findByIdAndUpdate(
        req.params.id,
        { status: req.body.status },
        { new: true }
      );

      res.json({ message: "Application updated", application });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);

module.exports = router;
