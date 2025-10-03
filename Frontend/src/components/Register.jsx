import React, { useState } from "react";
import { Link } from "react-router-dom";

// Domain and Services
const domainServices = {
  Software: ["Web Developer", "App Developer", "Software Engineer", "AI Engineer"],
  Mechanical: ["Automotive Engineer", "HVAC Specialist", "Manufacturing Engineer"],
  Civil: ["Structural Engineer", "Site Supervisor", "Surveyor"],
  Electrical: ["Power Engineer", "Electronics Engineer", "Control Systems"],
  DataScience: ["Data Analyst", "Data Scientist", "ML Engineer"],
  Management: ["Project Manager", "Business Analyst", "Operations Manager"],
  Medical: ["Biomedical Engineer", "Healthcare Tech Specialist"],
  Design: ["UI/UX Designer", "Graphic Designer", "Product Designer"],
};

const experienceOptions = ["1-5 years", "6-10 years", "11-15 years", "16+ years"];
const locations = ["Lahore", "Karachi", "Faisalabad", "Islamabad", "Others"];

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    picture: null,
    qualification: "",
    phone: "",
    email: "",
    domain: "",
    service: "",
    projects: "",
    projectDetails: "",
    experience: "",
    location: "",
    description: "",
    about: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: files ? files[0] : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        data.append(key, value);
      });

      const res = await fetch("http://localhost:5000/api/consultants/register", {
        method: "POST",
        body: data,
      });

      const result = await res.json();
      if (res.ok) {
        setMessage("✅ " + result.message);
        setFormData({
          name: "",
          picture: null,
          qualification: "",
          phone: "",
          email: "",
          domain: "",
          service: "",
          projects: "",
          projectDetails: "",
          experience: "",
          location: "",
          description: "",
          about: "",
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
        <h2 className="text-3xl font-bold text-blue-700 mb-6 text-center">
          Register Consultant
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name */}
          <div>
            <label className="block mb-2 font-medium">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Picture */}
          <div>
            <label className="block mb-2 font-medium">Picture</label>
            <input
              type="file"
              name="picture"
              accept="image/*"
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-2"
              required
            />
          </div>

          {/* Qualification */}
          <div>
            <label className="block mb-2 font-medium">Qualification</label>
            <input
              type="text"
              name="qualification"
              value={formData.qualification}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Domain */}
          <div>
            <label className="block mb-2 font-medium">Domain</label>
            <select
              name="domain"
              value={formData.domain}
              onChange={(e) =>
                setFormData({ ...formData, domain: e.target.value, service: "" })
              }
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="">Select Domain</option>
              {Object.keys(domainServices).map((domain, i) => (
                <option key={i} value={domain}>
                  {domain}
                </option>
              ))}
            </select>
          </div>

          {/* Service */}
          <div>
            <label className="block mb-2 font-medium">Service</label>
            <select
              name="service"
              value={formData.service}
              onChange={handleChange}
              disabled={!formData.domain}
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="">Select Service</option>
              {formData.domain &&
                domainServices[formData.domain].map((srv, i) => (
                  <option key={i} value={srv}>
                    {srv}
                  </option>
                ))}
            </select>
          </div>

          {/* Projects */}
          <div>
            <label className="block mb-2 font-medium">No. of Projects</label>
            <input
              type="text"
              name="projects"
              value={formData.projects}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500"
              placeholder="Enter number of projects"
              required
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">Project Details</label>
            <textarea
              name="projectDetails"
              rows="3"
              value={formData.projectDetails}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500"
              placeholder="Write details about your projects"
            />
          </div>

          {/* Experience */}
          <div>
            <label className="block mb-2 font-medium">Years of Experience</label>
            <select
              name="experience"
              value={formData.experience}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="">Select Experience</option>
              {experienceOptions.map((exp, i) => (
                <option key={i} value={exp}>
                  {exp}
                </option>
              ))}
            </select>
          </div>

          {/* Location */}
          <div>
            <label className="block mb-2 font-medium">Location</label>
            <select
              name="location"
              value={formData.location}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="">Select Location</option>
              {locations.map((loc, i) => (
                <option key={i} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>

          {/* About */}
          <div>
            <label className="block mb-2 font-medium">About</label>
            <textarea
              name="about"
              rows="3"
              value={formData.about}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500"
              placeholder="Tell us about yourself"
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
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500"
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
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Save Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Save
          </button>
        </form>

        {/* Message */}
        {message && (
          <p
            className={`mt-4 text-center font-medium ${
              message.startsWith("✅") ? "text-green-600" : "text-red-600"
            }`}
          >
            {message}
          </p>
        )}

        {/* Company Register Link */}
        <div className="mt-4 text-center">
          <Link
            to="/company/register"
            className="text-blue-600 font-semibold hover:underline"
          >
            Company Registered
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
