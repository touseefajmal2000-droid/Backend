import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function AdminConsultantDetail() {
  const { id } = useParams();
  const [consultant, setConsultant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
useEffect(() => {
  const fetchConsultant = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/admin/consultants/${id}`);
      if (!res.ok) throw new Error("Failed to fetch consultant");
      const data = await res.json();
      setConsultant(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  fetchConsultant();
}, [id]);



  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;
  if (!consultant) return <p className="text-center mt-10">Consultant not found</p>;

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6 md:px-16">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden grid md:grid-cols-2">
        <div className="h-96 md:h-auto">
          <img
            src={
              consultant.picture
                ? `http://localhost:5000${consultant.picture}`
                : "http://localhost:5000/default-avatar.png"
            }
            alt={consultant.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-8 flex flex-col justify-center">
          <h1 className="text-3xl font-bold text-blue-700 mb-4">{consultant.name}</h1>

          <p className="text-gray-600 mb-2"><b>Email:</b> {consultant.email}</p>
          <p className="text-gray-600 mb-2"><b>Phone:</b> {consultant.phone}</p>
          <p className="text-gray-600 mb-2"><b>Qualification:</b> {consultant.qualification}</p>
          <p className="text-gray-600 mb-2"><b>Domain:</b> {consultant.domain}</p>
          <p className="text-gray-600 mb-2"><b>Service/Specialty:</b> {consultant.service || consultant.specialty}</p>
          <p className="text-gray-600 mb-2"><b>Projects:</b> {consultant.projects}</p>
          <p className="text-gray-600 mb-2"><b>Project Details:</b> {consultant.projectDetails}</p>
          <p className="text-gray-600 mb-2"><b>Experience:</b> {consultant.experience}</p>
          <p className="text-gray-600 mb-2"><b>Location:</b> {consultant.location}</p>
          <p className="text-gray-600 mt-2"><b>About:</b> {consultant.about}</p>

        </div>
      </div>
    </div>
  );
}
