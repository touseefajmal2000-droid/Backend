const path = require("path");
const express = require("express");
const bcrypt = require("bcrypt");
const Company = require("../models/Company");        // ✅ match file name (capital C)
const Consultant = require("../models/Consultant");  // ✅ match file name
const HireRequest = require("../models/Hiring");     // ✅ consistent import
const router = express.Router();
const Project = require("../models/Project");
const multer = require("multer");
// -------------------- Company Registration --------------------

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/companies"); // folder for company logos
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

router.post("/register", upload.single("logo"), async (req, res) => {
  try {
    // Check if company already exists
    const existing = await Company.findOne({ email: req.body.email });
    if (existing) return res.status(400).json({ error: "Company already exists" });

    // Hash the password
    const hashedPassword = await bcrypt.hash(req.body.password, 10);

    const company = new Company({
      name: req.body.name,
      email: req.body.email,
      password: hashedPassword, // <-- hashed
      website: req.body.website,
      phone: req.body.phone,
      address: req.body.address,
      industry: req.body.industry,
       domain: req.body.domain
      // logo: req.file ? `/uploads/companies/${req.file.filename}` : null,
    });

    await company.save();
    res.status(201).json({ message: "Company registered successfully!", company });
  } catch (err) {
    console.error("❌ Error registering company:", err);
    res.status(500).json({ error: err.message });
  }
});

// -------------------- Project Status --------------------
router.put("/projects/:id/status", async (req, res) => {
  try {
    const { status } = req.body;

    if (!["pending", "approved", "rejected", "completed"].includes(status)) {
      return res.status(400).json({ error: "Invalid status" });
    }

    const project = await Project.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!project) return res.status(404).json({ error: "Project not found" });

    res.json(project);
  } catch (error) {
    console.error("Error updating project status:", error);
    res.status(500).json({ error: "Server error" });
  }
});

// ✅ Dedicated complete endpoint
router.put("/projects/:id/complete", async (req, res) => {
  try {
    const project = await Project.findByIdAndUpdate(
      req.params.id,
      { status: "completed" },
      { new: true }
    );

    if (!project) return res.status(404).json({ error: "Project not found" });

    res.json({ message: "Project marked as completed", project });
  } catch (error) {
    console.error("Error completing project:", error);
    res.status(500).json({ error: "Server error" });
  }
});
;

router.post("/:id/hire", async (req, res) => {
  try {
    const companyId = req.params.id;
    const { consultantId, project } = req.body;

    if (!consultantId || !project?.title) {
      return res.status(400).json({ error: "Title and consultantId are required" });
    }

    const newProject = new Project({
      title: project.title,
      description: project.purpose, // map frontend "purpose" → backend "description"
      budget: project.budget,
      deadline: project.time ? new Date(project.time) : null,
      companyId,
      consultantId,
      status: "pending",
    });

    await newProject.save();

    res.status(201).json({
      message: "✅ Project submitted for admin approval",
      project: newProject,
    });
  } catch (err) {
    console.error("Hire error:", err);
    res.status(500).json({ error: err.message });
  }
});

// -------------------- Get Company by ID --------------------
router.get("/:id", async (req, res) => {
  try {
    const company = await Company.findById(req.params.id).select("-password");
    if (!company) {
      return res.status(404).json({ msg: "Company not found" });
    }
    res.json(company);
  } catch (err) {
    console.error("Error fetching company:", err);
    res.status(500).json({ msg: "Server error" });
  }
});

// -------------------- Update Company Profile --------------------
router.put("/:id", async (req, res) => {
  try {
    const updates = req.body;

    // Hash password if updating
    if (updates.password) {
      const salt = await bcrypt.genSalt(10);
      updates.password = await bcrypt.hash(updates.password, salt);
    }

    const company = await Company.findByIdAndUpdate(req.params.id, updates, {
      new: true,
    }).select("-password");

    if (!company) {
      return res.status(404).json({ msg: "Company not found" });
    }

    res.json(company);
  } catch (err) {
    console.error("Error updating company:", err);
    res.status(500).json({ msg: "Server error" });
  }
});


// -------------------- Login Company --------------------
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const company = await Company.findOne({ email });
    if (!company) return res.status(400).json({ error: "Invalid credentials" });

    const match = await bcrypt.compare(password, company.password);
    if (!match) return res.status(400).json({ error: "Invalid credentials" });

    // Convert to plain object and exclude sensitive fields
    const companyObj = company.toObject();
    delete companyObj.password;

    // Explicitly pick only the fields we want to send back
    const safeCompany = {
      _id: company._id,
      name: company.name,
      email: company.email,
      website: company.website,
      phone: company.phone,
      address: company.address,
      industry: company.industry,
      domain: company.domain,
      status: company.status,
      active: company.active,
      role: "company"
    };

    res.json({ message: "Login successful", company: safeCompany });
  } catch (err) {
    console.error("Error logging in company:", err);
    res.status(500).json({ error: err.message });
  }
});


// -------------------- Get all hired consultants for a company --------------------
router.get("/:companyId/hired", async (req, res) => {
  const { companyId } = req.params;

  if (!companyId) {
    return res.status(400).json({ message: "companyId is required" });
  }

  try {
    const hired = await HireRequest.find({ company: companyId })
      .populate("consultant", "name service picture") // optional: get consultant details
      .sort({ createdAt: -1 });

    res.json(hired);
  } catch (err) {
    console.error("Error fetching hired consultants:", err);
    res.status(500).json({ error: err.message });
  }
});

// -------------------- Cancel a hire request --------------------
router.delete("/:companyId/hire/:hireRequestId", async (req, res) => {
  const { companyId, hireRequestId } = req.params;

  try {
    const hire = await HireRequest.findOne({ _id: hireRequestId, company: companyId });
    if (!hire) return res.status(404).json({ message: "Hire request not found" });

    await hire.deleteOne();
    res.json({ message: "Hire request cancelled successfully" });
  } catch (err) {
    console.error("Error cancelling hire request:", err);
    res.status(500).json({ error: err.message });
  }
});

// -------------------- Send Hire Request --------------------
router.post("/:companyId/hire", async (req, res) => {
  const { companyId } = req.params;
  const { consultantId, message } = req.body;

  if (!companyId || !consultantId) {
    return res
      .status(400)
      .json({ message: "companyId and consultantId are required" });
  }

  try {
    // Check if consultant exists
    const consultant = await Consultant.findById(consultantId);
    if (!consultant)
      return res.status(404).json({ message: "Consultant not found" });

    const hireRequest = new HireRequest({
      company: companyId,
      consultant: consultantId,
      message: message || "",
    });

    await hireRequest.save();

    res.status(201).json({
      message: "Hire request sent successfully",
      hireRequest,
      consultant: {
        _id: consultant._id,
        name: consultant.name,
      },
    });
  } catch (err) {
    console.error("Error sending hire request:", err);
    res.status(500).json({ error: err.message });
  }
});


module.exports = router;
