import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const ConsultantProfile = () => {
  const navigate = useNavigate();
  const [consultant, setConsultant] = useState(null);
  const [form, setForm] = useState({});
  const [loading, setLoading] = useState(true);

  const consultantData = JSON.parse(localStorage.getItem("consultant"));

  useEffect(() => {
  if (!consultantData || !consultantData._id) {
    navigate("/login");
    return;
  }

  const fetchConsultant = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/consultants/${consultantData._id}`);
      const data = await res.json();
      setConsultant(data);
      setForm(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  fetchConsultant();
}, [navigate]);   // ✅ only depends on navigate


  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSave = async () => {
  if (!consultantData || !consultantData._id) return;

  const body = { ...form };
  if (!body.password) delete body.password; // ✅ don’t send empty password

  const res = await fetch(`http://localhost:5000/api/consultants/${consultantData._id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    alert("Failed to update profile");
    return;
  }

  const updated = await res.json();
  setConsultant(updated);
  localStorage.setItem("consultant", JSON.stringify(updated));
  alert("✅ Profile updated!");
};

  if (loading) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="min-h-screen bg-gray-50 py-12 flex justify-center">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-2xl">
        <h1 className="text-2xl font-bold text-blue-700 mb-6">Consultant Profile</h1>

        <div className="space-y-4">
          <input
            name="name"
            value={form.name || ""}
            onChange={handleChange}
            placeholder="Full Name"
            className="w-full p-3 border rounded"
          />
          <input
            name="email"
            value={form.email || ""}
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
            name="service"
            value={form.service || ""}
            onChange={handleChange}
            placeholder="Service"
            className="w-full p-3 border rounded"
          />
          <input
            name="qualification"
            value={form.qualification || ""}
            onChange={handleChange}
            placeholder="Qualification"
            className="w-full p-3 border rounded"
          />
          <input
            type="password"
            name="password"
            onChange={handleChange}
            placeholder="New Password"
            className="w-full p-3 border rounded"
          />
          <textarea
            name="description"
            value={form.description || ""}
            onChange={handleChange}
            placeholder="About you"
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

export default ConsultantProfile;
