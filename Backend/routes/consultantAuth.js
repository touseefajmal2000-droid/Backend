// routes/consultantAuth.js
const express = require("express");
const bcrypt = require("bcryptjs");
const Consultant = require("../models/Consultant"); // make sure path is correct
const { route } = require("./consultants");

const router = express.Router();

// POST /api/consultantAuth/register
router.post("/register", async (req, res) => {
  try {
    const { email, password, confirmPassword } = req.body;

    if (!email || !password || !confirmPassword)
      return res.status(400).json({ error: "All fields are required" });

    if (password !== confirmPassword)
      return res.status(400).json({ error: "Passwords do not match" });

    // Find existing consultant by email
    const consultant = await Consultant.findOne({ email });
    if (!consultant) return res.status(404).json({ error: "Consultant email not found" });

    if (consultant.password)
      return res.status(400).json({ error: "This consultant already has a login" });

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    consultant.password = hashedPassword;
    await consultant.save();

    const { password: _, ...consultantData } = consultant.toObject();
    res.json({ message: "Consultant account created successfully", consultant: consultantData });
  } catch (err) {
    console.error("Register error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const consultant = await Consultant.findOne({ email });

    if (!consultant || !consultant.password) {
      return res.status(400).json({ error: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, consultant.password);
    if (!isMatch) return res.status(400).json({ error: "Invalid credentials" });

    // Ensure role is included
    res.json({ consultant: { 
      _id: consultant._id,
      name: consultant.name,
      email: consultant.email,
      role: consultant.role,   // <--- send role
      status: consultant.status
    }});
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});


router.post('/logout', (req, res) => {
  
  res.json({ message: "Logout successful" });
});

module.exports = router;
