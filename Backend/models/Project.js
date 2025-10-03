const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    // purpose: { type: String, required: true },
    domain: { type: String, required: true },
    budget: { type: Number, required: true },
    deadline: { type: Date, required: true },
    status: { type: String, default: "pending" },

    companyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Company", // reference to company model
      required: true,
    },
    consultantId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Consultant", // reference to consultant model
      default: null,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Project", projectSchema);
