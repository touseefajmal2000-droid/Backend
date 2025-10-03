// models/User.js
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { 
    type: String, 
    enum: ["admin", "consultant", "company", "user"], 
    default: "user" 
  },
  // role-specific fields
  qualification: { type: String },   // consultant
  website: { type: String },         // company
  phone: { type: String },           // company/consultant/user
});

module.exports = mongoose.model("User", userSchema);
