const mongoose = require("mongoose");

const companySchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  website: { type: String },
  phone: { type: String },
  address: { type: String },

  // 🔹 Industry (Software, Construction, etc.)
  industry: { type: String, required: true },

  // 🔹 Domain (specific to the industry, e.g., Website, App, etc.)
  domain: { type: String, required: true },

  // logo: { type: String },

  // 🔹 Status & Active flags
  status: { 
    type: String, 
    enum: ["pending", "approved", "rejected"], 
    default: "pending" 
  },
  active: { type: Boolean, default: true },

  createdAt: { type: Date, default: Date.now },
});

const Company = mongoose.model("Company", companySchema);
module.exports = Company;
