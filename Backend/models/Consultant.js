const mongoose = require("mongoose");

const consultantSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: String,
  qualification: String,

  // New fields
  domain: String,
  service: String,
  projects: String,
  projectDetails: String,
  experience: String,
  location: String,
  about: String,
  picture: String,
  password: String, // store hashed password here
  status: { type: String, default: "pending" },
  role: { type: String, default: "consultant" },
  active: { type: Boolean, default: true },


  createdAt: { type: Date, default: Date.now },
});

// Prevent model overwrite
const Consultant =
  mongoose.models.Consultant || mongoose.model("Consultant", consultantSchema);

module.exports = Consultant;
