const express = require("express");
const Hiring = require("../models/Hiring");

const router = express.Router();

// Get all hiring requests for a consultant
router.get("/consultant/:id", async (req, res) => {
  try {
    const hiringRequests = await Hiring.find({ consultant: req.params.id })
      .populate("company", "name profile website")
      .populate("consultant", "name email");

    res.json(hiringRequests);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
// Get all hiring requests for a company
router.get("/company/:id", async (req, res) => {
  try {
    const hiringRequests = await Hiring.find({ company: req.params.id })
      .populate("company", "name profile website")
      .populate("consultant", "name email");

    res.json(hiringRequests);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
/* =========================================================
   COMPANY CREATES A HIRING REQUEST
   ========================================================= */
// Create a hiring request
router.post("/", async (req, res) => {
  try {
    const { consultant, company, description } = req.body;
    const hiring = new Hiring({ consultant, company, description });
    await hiring.save();
    res.status(201).json(hiring);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

/* =========================================================
   CONSULTANT ACTIONS – CANCEL OR DONE
   ========================================================= */
router.put("/:id/cancel", async (req, res) => {
  try {
    const updated = await Hiring.findByIdAndUpdate(
      req.params.id,
      { status: "cancelled" },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put("/:id/done", async (req, res) => {
  try {
    const updated = await Hiring.findByIdAndUpdate(
      req.params.id,
      { status: "done" },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
