// src/pages/FindConsultant.jsx
import React, { useEffect, useState } from "react";
import SearchBar from "../pages/SearchBar";
import { useLocation } from "react-router-dom";

const FindConsultant = () => {
  const { search } = useLocation();
  const query = new URLSearchParams(search).get("query") || "";

  const [consultants, setConsultants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedConsultant, setSelectedConsultant] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    purpose: "",
    deadline: "",
    budget: "",
    domain: "",
  });

  const company = JSON.parse(localStorage.getItem("company"));

  useEffect(() => {
    const fetchConsultants = async () => {
      try {
        const res = await fetch(
          "http://localhost:5000/api/consultants/approved/public",
          { headers: { "Content-Type": "application/json" } }
        );
        if (!res.ok) throw new Error("Failed to fetch consultants");

        const data = await res.json();
        setConsultants(data);
      } catch (err) {
        console.error("Error fetching consultants:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchConsultants();
  }, []);

  const handleHireSubmit = async (e) => {
    e.preventDefault();
    if (!company?._id || !selectedConsultant?._id)
      return alert("Please login as a company first.");

    try {
      const res = await fetch("http://localhost:5000/api/admin/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companyId: company._id,
          consultantId: selectedConsultant._id,
          ...formData,
          status: "pending",
        }),
      });

      if (!res.ok) throw new Error("Failed to send hire request");

      alert("✅ Project submitted for admin approval");
      setSelectedConsultant(null);
      setFormData({
        title: "",
        purpose: "",
        deadline: "",
        budget: "",
        domain: "",
        description: "",
      });
    } catch (err) {
      console.error("Hire error:", err);
      alert("❌ Something went wrong while hiring");
    }
  };

  const filtered = consultants.filter(
    (c) =>
      c.name?.toLowerCase().includes(query.toLowerCase()) ||
      c.service?.toLowerCase().includes(query.toLowerCase()) ||
      c.qualification?.toLowerCase().includes(query.toLowerCase()) ||
      c.domain?.toLowerCase().includes(query.toLowerCase())
  );

  if (loading)
    return <p className="text-center text-gray-500 mt-10">Loading...</p>;

  return (
    <div className="px-6 md:px-3 lg:px-30">
      <SearchBar />

      <div className="px-6 md:px-12 lg:px-20">
        <h1 className="text-3xl font-bold text-blue-700 mb-6 text-center md:text-left">
          Results for: <span className="text-gray-700">{query}</span>
        </h1>

        {/* Changed grid to vertical list */}
        <div className="flex flex-col gap-6">
          {filtered.length > 0 ? (
            filtered.map((consultant) => (
              <div
                key={consultant._id}
                className="bg-white rounded-3xl shadow-lg p-6 flex flex-col md:flex-row md:items-center md:justify-between hover:shadow-2xl transition-all duration-500"
              >
                <div>
                  <h2 className="text-2xl font-bold text-blue-700 mb-2">
                    {consultant.name}
                  </h2>

                  <p className="text-gray-600">
                    <span className="font-semibold">Qualification: </span>
                    {consultant.qualification || "N/A"}
                  </p>

                  <p className="text-gray-600">
                    <span className="font-semibold">Domain: </span>
                    {consultant.domain || "N/A"}
                  </p>

                  <p className="text-gray-600">
                    <span className="font-semibold">Service/Specialty: </span>
                    {consultant.service || "N/A"}
                  </p>

                  <p className="text-gray-600">
                    <span className="font-semibold">Projects: </span>
                    {consultant.projects || 0}
                  </p>

                  <p className="text-gray-600">
                    <span className="font-semibold">Project Details: </span>
                    {Array.isArray(consultant.projectDetails)
                      ? consultant.projectDetails
                          .map((proj, idx) => `${idx + 1}. ${proj}`)
                          .join("  ")
                      : consultant.projectDetails || "N/A"}
                  </p>
                </div>

                {company && (
                  <div className="flex gap-2 mt-4 md:mt-0">
                    <button
                      onClick={() => setSelectedConsultant(consultant)}
                      className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                    >
                      Hire
                    </button>
                  </div>
                )}
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-center">No consultants found.</p>
          )}
        </div>
      </div>

      {/* Hire Modal */}
      {selectedConsultant && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-20">
          <div className="bg-white p-6 rounded-2xl shadow-lg w-full max-w-lg">
            <h2 className="text-2xl font-bold mb-4 text-blue-700">
              Hire {selectedConsultant.name}
            </h2>
            <form onSubmit={handleHireSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Project Title"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                required
                className="w-full border rounded p-2"
              />
              {/* <textarea
                placeholder="Purpose"
                value={formData.purpose}
                onChange={(e) =>
                  setFormData({ ...formData, purpose: e.target.value })
                }
                required
                className="w-full border rounded p-2"
              /> */}
              <input
                type="date"
                placeholder="Deadline"
                value={formData.deadline}
                onChange={(e) =>
                  setFormData({ ...formData, deadline: e.target.value })
                }
                required
                className="w-full border rounded p-2"
              />
              <input
                type="number"
                placeholder="Budget"
                value={formData.budget}
                onChange={(e) =>
                  setFormData({ ...formData, budget: e.target.value })
                }
                required
                className="w-full border rounded p-2"
              />
              <input
                type="text"
                placeholder="Domain"
                value={formData.domain}
                onChange={(e) =>
                  setFormData({ ...formData, domain: e.target.value })
                }
                required
                className="w-full border rounded p-2"
              />
                <input
                type="text"
                placeholder="Description"
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                required
                className="w-full border rounded p-2"
              />
              

              <div className="flex justify-end gap-2 mt-4">
                <button
                  type="button"
                  onClick={() => setSelectedConsultant(null)}
                  className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                >
                  Submit for Approval
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default FindConsultant;
