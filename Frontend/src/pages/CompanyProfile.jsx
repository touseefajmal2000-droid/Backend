import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const CompanyProfile = () => {
  const navigate = useNavigate();
  const [company, setCompany] = useState(null);
  const [form, setForm] = useState({});
  const [loading, setLoading] = useState(true);

  // Get user from localStorage (company)
  const storedCompany = JSON.parse(localStorage.getItem("company"));

 useEffect(() => {
  if (!storedCompany || storedCompany.role !== "company") {
    navigate("/company/login");
    return;
  }

  const fetchCompany = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/company/${storedCompany._id}`);
      const data = await res.json();
      setCompany(data);
      setForm(data);
    } catch (err) {
      console.error("Error fetching company:", err);
    } finally {
      setLoading(false);
    }
  };

  fetchCompany();
}, [navigate]);   // ✅ only depends on navigate


  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

const handleSave = async () => {
  try {
    const body = { ...form };
    if (!body.password) {
      delete body.password;   // remove empty password
    }

    const res = await fetch(`http://localhost:5000/api/company/${storedCompany._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || "Failed to update profile");
    }

    const updatedCompany = await res.json();
    setCompany(updatedCompany);
    setForm(updatedCompany);

    localStorage.setItem("company", JSON.stringify(updatedCompany));

    alert("✅ Profile updated successfully!");
  } catch (err) {
    console.error("Error updating company:", err);
    alert("❌ Failed to update profile.");
  }
};


  if (loading) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="min-h-screen bg-gray-50 py-12 flex justify-center">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-2xl">
        <h1 className="text-2xl font-bold text-blue-700 mb-6">Company Profile</h1>

        <div className="space-y-4">
          <input
            name="name"
            value={form.name || ""}
            onChange={handleChange}
            placeholder="Company Name"
            className="w-full p-3 border rounded"
          />
          <input
            name="email"
            value={form.email || ""}
            onChange={handleChange}
            disabled
            className="w-full p-3 border rounded bg-gray-100"
          />
          <input
            name="phone"
            value={form.phone || ""}
            onChange={handleChange}
            placeholder="Phone"
            className="w-full p-3 border rounded"
          />
          <input
            name="website"
            value={form.website || ""}
            onChange={handleChange}
            placeholder="Website"
            className="w-full p-3 border rounded"
          />
          <input
            name="address"
            value={form.address || ""}
            onChange={handleChange}
            placeholder="Address"
            className="w-full p-3 border rounded"
          />
          <input
            name="industry"
            value={form.industry || ""}
            onChange={handleChange}
            placeholder="Industry"
            className="w-full p-3 border rounded"
          />
          <input
            type="password"
            name="password"
            onChange={handleChange}
            placeholder="New Password (leave blank to keep current)"
            className="w-full p-3 border rounded"
          />
          <textarea
            name="description"
            value={form.description || ""}
            onChange={handleChange}
            placeholder="Company Description"
            className="w-full p-3 border rounded"
          />
        </div>

        <button
          onClick={handleSave}
          className="mt-6 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
        >
          Save Changes
        </button>
      </div>
    </div>
  );
};

export default CompanyProfile;
