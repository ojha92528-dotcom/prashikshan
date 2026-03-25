router.post(
  "/programs",
  verifyToken,
  allowRoles("faculty"),
  async (req, res) => {
    const program = new FacultyProgram({
      ...req.body,
      facultyId: req.user.id
    });
    await program.save();
    res.json({ message: "Program created", program });
  }
);
