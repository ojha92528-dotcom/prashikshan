const express = require("express");
const router = express.Router();
const Application = require("../models/Application");
const { verifyToken, allowRoles } = require("../middleware/authMiddleware");

// 🎓 Faculty views all applications
router.get(
  "/applications",
  verifyToken,
  allowRoles("faculty"),
  async (req, res) => {
    const applications = await Application.find()
      .populate("studentId", "name email")
      .populate("internshipId", "title duration");
    res.json(applications);
  }
);

// 🎓 Faculty approves or rejects
router.put(
  "/applications/:id",
  verifyToken,
  allowRoles("faculty"),
  async (req, res) => {
    const { status } = req.body; // approved / rejected

    if (!["approved", "rejected"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const application = await Application.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    res.json({
      message: `Application ${status}`,
      application
    });
  }
);

module.exports = router;
