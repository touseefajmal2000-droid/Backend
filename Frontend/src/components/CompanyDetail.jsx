// frontend/src/pages/CompanyDetail.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function CompanyDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCompany = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/admin/companies/${id}`);
        if (!res.ok) throw new Error("Failed to fetch company");

        const data = await res.json();
        setCompany(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCompany();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id]);

const updateStatus = async (status) => {
  const res = await fetch(`http://localhost:5000/api/admin/companies/${id}/status`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });
  const data = await res.json();
  setCompany(data); // update UI instantly
};
const toggleActive = async () => {
  const res = await fetch(`http://localhost:5000/api/admin/companies/${id}/toggle`, {
    method: "PUT",
  });
  const data = await res.json();
  setCompany(data); // refresh UI
};


  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;
  if (!company) return <p className="text-center mt-10">Company not found</p>;

  return (
    <div className="flex h-screen">
      {/* Left Side - Placeholder Image */}
      <div className="w-1/3 bg-gray-100 flex items-center justify-center">
        {company.logo ? (
          <img
            src={`http://localhost:5000${company.logo}`}
            alt={company.name}
            className="rounded-lg shadow-lg max-h-[80%]"
          />
        ) : (
              <img
      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqfd9btq5x-kkhWZEgRW61rz0C43rKZ1r2Iw&s"
      alt="Default Company"
      className="rounded-lg shadow-lg object-contain max-h-[33%] w-auto"
    />
  )}
      </div>

      {/* Right Side - Details */}
      <div className="w-2/3 p-8 overflow-y-auto">
        <h2 className="text-3xl font-bold mb-4 text-blue-700">
          {company.name}
        </h2>

        <p><b>Email:</b> {company.email}</p>
        <p><b>Phone:</b> {company.phone}</p>
        <p><b>Website:</b> <a href={company.website} target="_blank" rel="noreferrer" className="text-blue-600">{company.website}</a></p>
        <p><b>Industry:</b> {company.industry}</p>
        <p><b>Address:</b> {company.address}</p>

        <hr className="my-4" />

        {/* Show linked consultants summary only */}
        {company.consultants && company.consultants.length > 0 ? (
          <div>
            <h3 className="text-xl font-semibold mb-2">Consultants</h3>
            {company.consultants.map((c) => (
              <div key={c._id} className="mb-2 p-3 border rounded-lg bg-gray-50">
                <p><b>Name:</b> {c.name}</p>
                <p><b>Specialty:</b> {c.domain}</p>
                <p><b>Projects:</b> {c.projects}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No consultants linked</p>
        )}

        <p className="mt-4"><b>Status:</b> {company.status}</p>
        <p><b>Active:</b> {company.active ? "Yes" : "No"}</p>

      </div>
    </div>
  );
}
