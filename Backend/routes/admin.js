const express = require("express");
const multer = require("multer");
const Consultant = require("../models/Consultant");
const Company = require("../models/Company");
const Project = require("../models/Project");
const path = require("path");
const fs = require("fs");
const router = express.Router();


// -------------------- Companies --------------------
const uploadDir = path.join(__dirname, "../uploads/projects");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Multer storage config
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});
const upload = multer({ storage });

/**
 * Consultant sends project back to Admin
//  */
// router.post("/receive-project", upload.single("file"), async (req, res) => {
//   try {
//     const { projectId, projectName, domain, consultantId } = req.body;

//     const fileUrl = req.file ? `/uploads/projects/${req.file.filename}` : null;

//     // ✅ Update project in DB
//     const updatedProject = await Project.findByIdAndUpdate(
//       projectId,
//       {
//         status: "submitted-to-admin",
//         consultantId,
//         deliverable: fileUrl,
//         submittedAt: new Date(),
//       },
//       { new: true }
//     );

//     if (!updatedProject) {
//       return res.status(404).json({ success: false, message: "Project not found" });
//     }

//     res.json({
//       success: true,
//       message: "Project received successfully",
//       project: updatedProject,
//     });
//   } catch (err) {
//     console.error("❌ Error receiving project:", err);
//     res.status(500).json({ success: false, error: "Server error" });
//   }
// });

// PUT /api/admin/projects/:id/send
router.put("/projects/:id/send", async (req, res) => {
  try {
    const { consultantId } = req.body;
    const project = await Project.findByIdAndUpdate(
      req.params.id,
      { consultantId, status: "pending" }, // 👈 Always pending
      { new: true }
    ).populate("consultantId companyId");

    res.json({ consultant: project.consultantId, project });
  } catch (err) {
    res.status(500).json({ error: "Failed to send project" });
  }
});
// ✅ Consultant decision route
router.post("/project-decision", async (req, res) => {
  try {
    const { projectId, consultantId, decision } = req.body;

    if (!projectId || !consultantId || !decision) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const project = await Project.findByIdAndUpdate(
      projectId,
      { consultantId, status: decision },
      { new: true }
    ).populate("consultantId companyId");

    if (!project) {
      return res.status(404).json({ error: "Project not found" });
    }

    res.json({ success: true, project });
  } catch (err) {
    console.error("❌ Error updating project:", err);
    res.status(500).json({ error: "Server error while updating project" });
  }
});



// GET all companies
router.get("/companies", async (req, res) => {
  try {
    const companies = await Company.find();
    res.json(companies);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch companies" });
  }
});

// GET single company
router.get("/companies/:id", async (req, res) => {
  try {
    const company = await Company.findById(req.params.id);
    if (!company) return res.status(404).json({ message: "Company not found" });
    res.json(company);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// Approve company
router.put("/companies/approve/:id", async (req, res) => {
  try {
    const company = await Company.findByIdAndUpdate(
      req.params.id,
      { status: "approved" },
      { new: true }
    );
    if (!company) return res.status(404).json({ error: "Company not found" });
    res.json(company);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Reject company
router.put("/companies/reject/:id", async (req, res) => {
  try {
    const company = await Company.findByIdAndUpdate(
      req.params.id,
      { status: "rejected" },
      { new: true }
    );
    if (!company) return res.status(404).json({ error: "Company not found" });
    res.json(company);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// // Toggle company active
router.put("/companies/:id/toggle", async (req, res) => {
  try {
    const company = await Company.findById(req.params.id);
    if (!company) return res.status(404).json({ message: "Company not found" });

    company.isActive = !company.isActive;
    console.log("Toggling company:", company._id, "to", company.isActive);

    await company.save({ validateBeforeSave: false });

    res.json(company);
  } catch (err) {
    console.error("❌ Toggle company error:", err);
    res.status(500).json({ message: "Failed to toggle company", error: err.message });
  }
});


// -------------------- Projects --------------------

// Create project
router.post("/projects", async (req, res) => {
  try {
    const project = new Project(req.body);
    await project.save();
    res.status(201).json({ message: "Project created", project });
  } catch (err) {
    console.error("❌ Project save error:", err);
    res.status(500).json({ error: err.message });
  }
});


// Get all projects
router.get("/projects", async (req, res) => {
  try {
    const projects = await Project.find()
      .populate("companyId", "name email")
      .populate("consultantId", "name service");
    res.json(projects);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Approve project
router.put("/projects/approve/:id", async (req, res) => {
  try {
    const project = await Project.findByIdAndUpdate(
      req.params.id,
      { status: "approved" },
      { new: true }
    );
    if (!project) return res.status(404).json({ error: "Project not found" });
    res.json(project);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Reject project
router.put("/projects/reject/:id", async (req, res) => {
  try {
    const project = await Project.findByIdAndUpdate(
      req.params.id,
      { status: "rejected" },
      { new: true }
    );
    if (!project) return res.status(404).json({ error: "Project not found" });
    res.json(project);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Complete project
router.put("/projects/complete/:id", async (req, res) => {
  try {
    const project = await Project.findByIdAndUpdate(
      req.params.id,
      { status: "completed" },
      { new: true }
    );
    if (!project) return res.status(404).json({ error: "Project not found" });
    res.json(project);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


router.put("/projects/:projectId/send", async (req, res) => {
  try {
    const { projectId } = req.params;
    const { consultantId } = req.body; // <-- comes from frontend

    const project = await Project.findByIdAndUpdate(
      projectId,
      { status: "approved", consultantId },
      { new: true }
    );

    if (!project) return res.status(404).json({ error: "Project not found" });

    res.json({ message: "Project sent successfully", project });
  } catch (err) {
    console.error("Error sending project:", err);
    res.status(500).json({ error: "Server error" });
  }
});



// -------------------- Consultants --------------------

// Get all consultants
router.get("/consultants", async (req, res) => {
  try {
    const consultants = await Consultant.find();
    res.json(consultants);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get single consultant
router.get("/consultants/:id", async (req, res) => {
  try {
    const consultant = await Consultant.findById(req.params.id);
    if (!consultant) return res.status(404).json({ message: "Consultant not found" });
    res.json(consultant);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Approve consultant
router.put("/consultants/approve/:id", async (req, res) => {
  try {
    const consultant = await Consultant.findById(req.params.id);
    if (!consultant) return res.status(404).json({ error: "Consultant not found" });

    consultant.status = "approved";
    consultant.active = true;
    await consultant.save();

    res.json(consultant);  // ✅ return only consultant
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// Reject consultant
router.put("/consultants/reject/:id", async (req, res) => {
  try {
    const consultant = await Consultant.findByIdAndUpdate(
      req.params.id,
      { status: "rejected", active: false },
      { new: true }
    );
    if (!consultant) return res.status(404).json({ error: "Consultant not found" });
    res.json(consultant);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Toggle consultant active
router.put("/consultants/:id/toggle", async (req, res) => {
  try {
    const consultant = await Consultant.findById(req.params.id);
    if (!consultant) return res.status(404).json({ error: "Consultant not found" });

    consultant.active = !consultant.active;
    await consultant.save();

    res.json(consultant);  // ✅ return only consultant
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//*********************** consultant to admin and admin to company */

router.post("/company/receive-project", async (req, res) => {
  try {
    const { projectName, domain, consultantId, companyId } = req.body;
    // Save completed project in company DB
    res.json({ message: "Project received by company successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


module.exports = router;
