
const express = require("express");
const multer = require("multer");
const path = require("path");
const Consultant = require("../models/Consultant");
const Project = require("../models/Project");

const router = express.Router();

// ---------------- File upload setup ----------------
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/consultants");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});
const upload = multer({ storage });


// ---------------- Consultant CRUD ----------------

// ✅ Register consultant
router.post("/register", upload.single("picture"), async (req, res) => {
  try {
    const consultant = new Consultant({
      name: req.body.name,
      email: req.body.email,
      phone: req.body.phone,
      qualification: req.body.qualification,
      domain: req.body.domain,
      service: req.body.service,
      projects: req.body.projects,
      projectDetails: req.body.projectDetails,
      experience: req.body.experience,
      location: req.body.location,
      about: req.body.about,
      description: req.body.description,
      picture: req.file ? `/uploads/consultants/${req.file.filename}` : null,
    });

    await consultant.save();
    res.status(201).json({ message: "Consultant registered successfully!", consultant });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Public (company-side) consultants: only approved + active
router.get("/approved/public", async (req, res) => {
  try {
    const consultants = await Consultant.find({
      status: "approved",
      active: true,
    }).select("name qualification domain service projects projectDetails experience");
    res.json(consultants);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Get all consultants
router.get("/", async (req, res) => {
  try {
    const consultants = await Consultant.find();
    res.json(consultants);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Get single consultant by ID
router.get("/:id", async (req, res) => {
  try {
    const consultant = await Consultant.findById(req.params.id);

    if (!consultant) {
      return res.status(404).json({ message: "Consultant not found" });
    }

    res.json(consultant);
  } catch (err) {
    console.error("Error fetching consultant:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// ✅ Update consultant
router.put("/:id", upload.single("picture"), async (req, res) => {
  try {
    const updates = { ...req.body };
    if (req.file) updates.picture = `/uploads/consultants/${req.file.filename}`;

    const consultant = await Consultant.findByIdAndUpdate(req.params.id, updates, { new: true });
    res.json(consultant);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// ---------------- Projects & Assignments ----------------

// ✅ Get all projects for a consultant
router.get("/:consultantId/projects", async (req, res) => {
  try {
    const { consultantId } = req.params;

    const projects = await Project.find({ consultantId }).select(
      "title description domain deadline status"
    );

    res.json(projects);
  } catch (err) {
    console.error("Error fetching consultant projects:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// ✅ Rate consultant by a company
router.post("/:id/rate", async (req, res) => {
  const { id } = req.params;
  const { companyId, rating } = req.body;

  if (!companyId || !rating) return res.status(400).json({ message: "Missing data" });

  try {
    const consultant = await Consultant.findById(id);
    if (!consultant) return res.status(404).json({ message: "Consultant not found" });

    // Add rating
    if (!consultant.companyRatings) consultant.companyRatings = [];
    consultant.companyRatings.push(Number(rating));
    await consultant.save();

    const avgRating =
      consultant.companyRatings.reduce((a, b) => a + b, 0) /
      consultant.companyRatings.length;

    res.status(200).json({ message: "Rating added", avgRating });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ Get all approved projects (visible to consultants)
router.get("/projects", async (req, res) => {
  try {
    const projects = await Project.find({ status: "approved" }).select(
      "title description domain purpose deadline"
    );

    res.json(projects);
  } catch (err) {
    console.error("Consultant fetch projects error:", err);
    res.status(500).json({ error: err.message });
  }
});

// ✅ Assign project to consultant
router.post("/assign-project", async (req, res) => {
  try {
    const { title, description, purpose, domain, deadline, budget, companyId, consultantId } = req.body;

    const project = new Project({
      title,
      description,
      purpose,
      domain,
      budget,
      deadline,
      companyId,
      consultantId, // assign consultant here
      status: "pending"
    });

    await project.save();

    res.json({ message: "Project sent successfully", project });
  } catch (err) {
    console.error("Error assigning project:", err);
    res.status(500).json({ error: "Server error" });
  }
});
// consultant profile .......................
// -------------------- Get Consultant by ID --------------------
router.get("/:id", async (req, res) => {
  try {
    const consultant = await Consultant.findById(req.params.id).select("-password");
    if (!consultant) {
      return res.status(404).json({ msg: "Consultant not found" });
    }
    res.json(consultant);
  } catch (err) {
    console.error("Error fetching consultant:", err);
    res.status(500).json({ msg: "Server error" });
  }
});

// -------------------- Update Consultant Profile --------------------
router.put("/:id", async (req, res) => {
  try {
    const updates = { ...req.body };

    // if password is provided, hash it
    if (updates.password) {
      const salt = await bcrypt.genSalt(10);
      updates.password = await bcrypt.hash(updates.password, salt);
    } else {
      delete updates.password; // ✅ don’t overwrite with empty
    }

    const consultant = await Consultant.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true } // ✅ return updated doc
    ).select("-password");

    if (!consultant) {
      return res.status(404).json({ msg: "Consultant not found" });
    }

    res.json(consultant);
  } catch (err) {
    console.error("Error updating consultant:", err);
    res.status(500).json({ msg: "Server error" });
  }
});

// GET /api/consultants/search?status=approved&query=...
router.get("/search", async (req, res) => {
  try {
    const { status, query } = req.query;

    let filter = {};
    if (status) filter.status = status; // e.g., "approved"
    if (query) {
      filter.$or = [
        { name: { $regex: query, $options: "i" } },
        { email: { $regex: query, $options: "i" } }
      ];
    }

    const consultants = await Consultant.find(filter).sort({ name: 1 });
    res.json(consultants);
  } catch (err) {
    console.error("Error fetching consultants:", err.message);
    res.status(500).json({ error: "Server error" });
  }
});



module.exports = router;
