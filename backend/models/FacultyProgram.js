const mongoose = require("mongoose");

const FacultyProgramSchema = new mongoose.Schema({
  title: String,
  description: String,
  duration: String,
  facultyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }
}, { timestamps: true });

module.exports = mongoose.model("FacultyProgram", FacultyProgramSchema);
