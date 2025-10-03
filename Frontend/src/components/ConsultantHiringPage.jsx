// src/pages/ConsultantHiringPage.jsx
import React, { useEffect, useState } from "react";

export default function ConsultantHiringPage() {
  const savedConsultant = localStorage.getItem("consultant");
  const consultant = savedConsultant ? JSON.parse(savedConsultant) : null;

  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await fetch(
          `http://localhost:5000/api/consultants/${consultant._id}/projects`
        );
        if (!res.ok) throw new Error("Failed to fetch projects");
        const data = await res.json();

        // ✅ Ensure all newly assigned projects default to "pending"
        const normalized = data.map((p) => ({
          ...p,
          status: p.status || "pending",
        }));

        setProjects(normalized);
      } catch (err) {
        console.error("Error fetching consultant projects:", err);
      }
    };

    if (consultant?._id) fetchProjects();
  }, [consultant?._id]);

  // ✅ Approve / Reject handler
  const handleDecision = async (project, decision) => {
    try {
      const payload = {
        projectId: project._id,
        consultantId: consultant._id,
       decision, // "approved" | "rejected" // 👈 backend expects "status"
      };

      const res = await fetch("http://localhost:5000/api/admin/project-decision", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Failed to send decision to admin");

      // ✅ Local update (reflect instant UI change)
      setProjects((prev) =>
        prev.map((p) =>
          p._id === project._id ? { ...p, status: decision } : p
        )
      );
    } catch (err) {
      console.error("Error sending decision:", err);
      alert("❌ Error sending decision to admin");
    }
  };

  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <h2 className="text-xl font-bold text-blue-700 mb-4">Your Projects</h2>

      {projects.length === 0 ? (
        <p className="text-gray-500">No projects assigned yet.</p>
      ) : (
        <div className="space-y-4">
          {projects.map((project) => (
            <div
              key={project._id}
              className="p-4 bg-white rounded shadow hover:shadow-md transition"
            >
              {/* Project Info */}
              <h3 className="font-bold text-lg text-blue-600">{project.title}</h3>
              <p className="text-gray-700">
                <strong>Domain:</strong> {project.domain}
              </p>
              <p className="text-gray-600">
                <strong>Description:</strong> {project.description}
              </p>
              <p className="text-gray-500">
                <strong>Deadline:</strong>{" "}
                {new Date(project.deadline).toLocaleDateString()}
              </p>
              <p className="text-sm text-gray-500">
                <strong>Status:</strong>{" "}
                <span
                  className={
                    project.status === "approved"
                      ? "text-green-600 font-semibold"
                      : project.status === "rejected"
                      ? "text-red-600 font-semibold"
                      : "text-gray-600"
                  }
                >
                  {project.status}
                </span>
              </p>

         {/* Action buttons */}
<div className="flex gap-2 mt-3">
  {project.status === "pending" && (
    <>
      <button
        onClick={() => handleDecision(project, "approved")}
        className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
      >
        Approve
      </button>
      <button
        onClick={() => handleDecision(project, "rejected")}
        className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
      >
        Reject
      </button>
    </>
  )}

  {project.status === "approved" && (
    <button
      onClick={() => handleDecision(project, "rejected")}
      className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
    >
      Reject
    </button>
  )}

  {project.status === "rejected" && (
    <button
      onClick={() => handleDecision(project, "approved")}
      className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
    >
      Approve
    </button>
  )}
</div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}
