import React, { useEffect, useState } from "react";

const HiringPage = () => {
  const company = JSON.parse(localStorage.getItem("company"));
  const [hired, setHired] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchHired = async () => {
    if (!company?._id) return;
    try {
      const res = await fetch(`http://localhost:5000/api/company/${company._id}/hired`);
      const data = await res.json();
      setHired(data);
    } catch (err) {
      console.error("Error fetching hired consultants:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (hireRequestId) => {
    if (!window.confirm("Are you sure you want to cancel this hire?")) return;
    try {
      const res = await fetch(
        `http://localhost:5000/api/company/${company._id}/hire/${hireRequestId}`,
        { method: "DELETE" }
      );
      if (!res.ok) throw new Error("Failed to cancel hire");

      setHired((prev) => prev.filter((h) => h._id !== hireRequestId));
    } catch (err) {
      console.error(err);
      alert("Failed to cancel hire.");
    }
  };

  useEffect(() => {
    fetchHired();
  }, [company?._id]);

  if (!company)
    return <p className="text-center mt-10 text-red-500">Please login as a company</p>;

  if (loading)
    return <p className="text-center mt-10">Loading hired consultants...</p>;

  if (!hired.length)
    return <p className="text-center mt-10">No consultants hired yet.</p>;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-blue-700 mb-6 text-center">
        Hired Consultants
      </h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {hired.map((hire) => (
          <div
            key={hire._id}
            className="bg-white rounded-3xl shadow-lg p-4 flex flex-col items-center"
          >
            <img
              src={
                hire.consultant?.picture
                  ? `http://localhost:5000${hire.consultant.picture}`
                  : "/default-avatar.png"
              }
              alt={hire.consultant?.name || "Consultant"}
              className="w-32 h-32 object-cover rounded-full mb-4"
            />
            <h2 className="text-xl font-bold text-blue-700">
              {hire.consultant?.name || "No Name"}
            </h2>
            <p className="text-gray-600">{hire.consultant?.service || "N/A"}</p>
            <p className="text-gray-500 text-sm mt-1">{hire.message || ""}</p>

            <button
              onClick={() => handleCancel(hire._id)}
              className="mt-4 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
            >
              Cancel
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HiringPage;
