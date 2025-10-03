import React, { useState } from "react";

const industriesList = [
  "Software",
  "Construction",
  "Education",
  "Healthcare",
  "Finance",
];

// Domain options by industry
const domainOptionsByIndustry = {
  Software: [
    "Website",
    "Mobile App",
    "Desktop App",
    "SaaS",
    "API",
    "ERP",
    "CRM",
    "Custom Software",
     "All",
      "Others",
  ],
  Construction: [
    "Project Management System",
    "Architecture/Design Tool",
    "Construction ERP",
    "Estimation & Billing",
    "On-Site Mobile App",
     "All",
    "Others",
  ],
  Education: [
    "Learning Management System (LMS)",
    "E-Learning Platform",
    "School ERP",
    "Student Portal",
    "Education Mobile App",
    "Institute Website",
     "All",
    "Others",
  ],
  Healthcare: [
    "Hospital Management System",
    "Electronic Medical Records (EMR/EHR)",
    "Telemedicine App",
    "Pharmacy Management",
    "Lab Information System",
    "Healthcare Website/App",
     "All",
    "Others",
  ],
  Finance: [
    "Banking Software",
    "Payment Gateway",
    "FinTech Mobile App",
    "Accounting/ERP",
    "Trading Platform",
    "Finance Website",
    "All",
    "Others",
  ],
};

const CompanyRegister = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    website: "",
    phone: "",
    address: "",
    industry: "",
    domain: "",

  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        data.append(key, value);
      });

      const res = await fetch("http://localhost:5000/api/company/register", {
        method: "POST",
        body: data,
      });

      const result = await res.json();
      if (res.ok) {
        setMessage("✅ " + result.message);
        setFormData({
          name: "",
          email: "",
          password: "",
          website: "",
          phone: "",
          address: "",
          industry: "",
          domain: "",
        });
      } else {
        setMessage("❌ " + result.error);
      }
    } catch (err) {
      setMessage("❌ Something went wrong: " + err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="bg-white bg-opacity-90 backdrop-blur-md p-8 md:p-12 shadow-xl rounded-2xl max-w-lg w-full">
        <h2 className="text-3xl font-bold text-green-700 mb-6 text-center">
          Company Register
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
    
          {/* Name */}
          <div>
            <label className="block mb-2 font-medium">Company Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3"
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className="block mb-2 font-medium">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block mb-2 font-medium">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3"
              required
            />
          </div>

          {/* Website */}
          <div>
            <label className="block mb-2 font-medium">Website</label>
            <input
              type="text"
              name="website"
              value={formData.website}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block mb-2 font-medium">Phone</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3"
            />
          </div>

          {/* Address */}
          <div>
            <label className="block mb-2 font-medium">Address</label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3"
            />
          </div>

          {/* Industry */}
          <div>
            <label className="block mb-2 font-medium">Industry</label>
            <select
              name="industry"
              value={formData.industry}
              onChange={(e) => {
                handleChange(e);
                setFormData((prev) => ({ ...prev, domain: "" })); // reset domain on industry change
              }}
              className="w-full border border-gray-300 rounded-lg p-3"
            >
              <option value="">Select Industry</option>
              {industriesList.map((industry, idx) => (
                <option key={idx} value={industry}>
                  {industry}
                </option>
              ))}
            </select>
          </div>

          {/* Domain - changes with industry */}
          {formData.industry && (
           <div>
  <label className="block mb-2 font-medium">Domain</label>
  <select
    name="domain"
    value={formData.domain}
    onChange={handleChange}
    className="w-full border border-gray-300 rounded-lg p-3"
    required
  >
    <option value="">Select Domain</option>
    {domainOptionsByIndustry[formData.industry]?.map((domain, idx) => (
      <option key={idx} value={domain}>
        {domain}
      </option>
    ))}
  </select>
</div>

          )}

          <button
            type="submit"
            className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition"
          >
            Register
          </button>
        </form>

        {message && (
          <p
            className={`mt-4 text-center font-medium ${
              message.startsWith("✅") ? "text-green-600" : "text-red-600"
            }`}
          >
            {message}
          </p>
        )}
      </div>
    </div>
  );
};

export default CompanyRegister;
