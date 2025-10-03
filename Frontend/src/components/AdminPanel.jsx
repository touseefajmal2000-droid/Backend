// src/pages/AdminPanel.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Chat from "../components/Chat";

export default function AdminPanel() {

  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("dashboard");
  const [subTab, setSubTab] = useState("overview");
  const [consultants, setConsultants] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [projects, setProjects] = useState([]);
  const [selectedConsultants, setSelectedConsultants] = useState({});
  const [searchTerm, setSearchTerm] = useState("");
  const [admin, setAdmin] = useState(null);
// Inside AdminPanel component, add these state hooks
const [activeChat, setActiveChat] = useState(null);
const [chatUsers, setChatUsers] = useState([]);

  // Load admin from localStorage on mount
useEffect(() => {
  const saved = localStorage.getItem("admin");
  console.log("Saved admin from localStorage:", saved); // 👈 debug
  if (saved) {
    setAdmin(JSON.parse(saved));
  }
}, []);
;

  // Fetch all data
  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [cRes, coRes, pRes] = await Promise.all([
          axios.get("http://localhost:5000/api/admin/consultants"),
          axios.get("http://localhost:5000/api/admin/companies"),
          axios.get("http://localhost:5000/api/admin/projects"),
        ]);
        setConsultants(cRes.data);
        setCompanies(coRes.data);
        setProjects(pRes.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchAll();
  }, [activeTab]);
 // Fetch chat users when Messages tab is active

useEffect(() => {
  if (activeTab === "messages") {
    const fetchChatUsers = async () => {
      try {
        const [consultantsRes, companiesRes] = await Promise.all([
          axios.get("http://localhost:5000/api/admin/consultants"),
          axios.get("http://localhost:5000/api/admin/companies")
        ]);
        
        // Combine consultants and companies into one list
        const allUsers = [
          ...consultantsRes.data.map(c => ({ ...c, userRole: "consultant" })),
          ...companiesRes.data.map(c => ({ ...c, userRole: "company" }))
        ];
        
        setChatUsers(allUsers);
      } catch (err) {
        console.error("Failed to fetch chat users:", err);
      }
    };
    fetchChatUsers();
  }
}, [activeTab]);
  
  // Logout
  const handleLogout = () => {
    localStorage.removeItem("admin");
    navigate("/");
  };

  // Consultant status update
  const updateConsultantStatus = async (status, id) => {
    try {
      const url =
        status === "approved"
          ? `http://localhost:5000/api/admin/consultants/approve/${id}`
          : `http://localhost:5000/api/admin/consultants/reject/${id}`;
      const res = await fetch(url, { method: "PUT" });
      if (!res.ok) throw new Error("Failed to update status");
      const updated = await res.json();
      setConsultants((prev) => prev.map((c) => (c._id === id ? updated : c)));
    } catch (err) {
      console.error(err);
    }
  };

  const toggleConsultantActive = async (id) => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/admin/consultants/${id}/toggle`,
        { method: "PUT" }
      );
      if (!res.ok) throw new Error("Failed to toggle active status");
      const updated = await res.json();
      setConsultants((prev) => prev.map((c) => (c._id === id ? updated : c)));
    } catch (err) {
      console.error(err);
    }
  };

  // Company status update
  const updateCompanyStatus = async (status, id) => {
    try {
      const url =
        status === "approved"
          ? `http://localhost:5000/api/admin/companies/approve/${id}`
          : `http://localhost:5000/api/admin/companies/reject/${id}`;
      const res = await fetch(url, { method: "PUT" });
      if (!res.ok) throw new Error("Failed to update status");
      const updated = await res.json();
      setCompanies((prev) => prev.map((c) => (c._id === id ? updated : c)));
    } catch (err) {
      console.error(err);
    }
  };

 const toggleCompanyActive = async (id) => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/admin/companies/${id}/toggle`,
        { method: "PUT" }
      );
      if (!res.ok) throw new Error("Failed to toggle active status");
      const updated = await res.json();
      setCompanies((prev) => prev.map((c) => (c._id === id ? updated : c)));
    } catch (err) {
      console.error(err);
    }
  };


  // Project updates
  const updateProjectStatus = async (projectId, status) => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/company/projects/${projectId}/status`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status }),
        }
      );
      if (!res.ok) throw new Error("Failed to update project status");
      const data = await res.json();
      setProjects((prev) => prev.map((p) => (p._id === projectId ? data : p)));
    } catch (error) {
      console.error(error);
    }
  };

  // Send project to consultant
  const handleSelectConsultant = (projectId, consultantId) => {
    setSelectedConsultants((prev) => ({ ...prev, [projectId]: consultantId }));
  };

  const renderSubTabs = (tabs) => (
    <div className="flex gap-3 mb-4">
      {tabs.map((tab, index) => (
        <button
          key={`${tab}-${index}`}
          onClick={() => setSubTab(tab)}
          className={`px-4 py-2 rounded-lg ${
            subTab === tab ? "bg-blue-600 text-white" : "bg-gray-200"
          }`}
        >
          {tab.charAt(0).toUpperCase() + tab.slice(1)}
        </button>
      ))}
    </div>
  );

  const filterConsultants = (c) => {
    if (subTab === "all") return true;
    if (subTab === "inactive") return !c.active;
    return c.status === subTab;
  };

  const filterCompanies = (c) => {
    if (subTab === "all") return true;
    if (subTab === "inactive") return !c.active;
    return c.status === subTab;
  };

  const filterProjectsBySubTab = (p) => {
    if (subTab === "all" || subTab === "overview") return true;
    return p.status === subTab;
  };

  return (
  <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-blue-700 text-white flex flex-col">
        <h2 className="text-2xl font-bold text-center py-6 border-b border-blue-500">
          Admin Panel
        </h2>
        <nav className="flex-1 px-4 space-y-2">
          {["dashboard", "consultants", "companies", "projects", "messages"].map(
            (tab, index) => (
              <button
                key={`${tab}-${index}`}
                onClick={() => {
                  setActiveTab(tab);
                  setSubTab(tab === "dashboard" ? "overview" : "all");
                }}
                className={`w-full text-left px-4 py-2 rounded-lg ${
                  activeTab === tab ? "bg-blue-500" : "hover:bg-blue-600"
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            )
          )}
        </nav>
        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 px-4 py-3 m-4 rounded-lg font-semibold"
        >
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6">
        {/* Dashboard */}
        {activeTab === "dashboard" && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Dashboard</h2>
            <div className="grid grid-cols-1 md:grid-cols-6 gap-6 mb-6">
              <div
                onClick={() =>
                  setActiveTab("consultants") || setSubTab("pending")
                }
                className="bg-white p-6 rounded-xl shadow cursor-pointer"
              >
                <h3 className="text-lg font-semibold">Pending Consultants</h3>
                <p className="text-2xl">
                  {consultants.filter((c) => c.status === "pending").length}
                </p>
              </div>
              <div
                onClick={() =>
                  setActiveTab("companies") || setSubTab("pending")
                }
                className="bg-white p-6 rounded-xl shadow cursor-pointer"
              >
                <h3 className="text-lg font-semibold">Pending Companies</h3>
                <p className="text-2xl">
                  {companies.filter((c) => c.status === "pending").length}
                </p>
              </div>
              <div
                onClick={() => setActiveTab("projects") || setSubTab("pending")}
                className="bg-white p-6 rounded-xl shadow cursor-pointer"
              >
                <h3 className="text-lg font-semibold">Pending Projects</h3>
                <p className="text-2xl">
                  {projects.filter((p) => p.status === "pending").length}
                </p>
              </div>
              <div
                onClick={() =>
                  setActiveTab("consultants") || setSubTab("approved")
                }
                className="bg-white p-6 rounded-xl shadow cursor-pointer"
              >
                <h3 className="text-lg font-semibold">Approved Consultants</h3>
                <p className="text-2xl">
                  {consultants.filter((c) => c.status === "approved").length}
                </p>
              </div>
              <div
                onClick={() =>
                  setActiveTab("companies") || setSubTab("approved")
                }
                className="bg-white p-6 rounded-xl shadow cursor-pointer"
              >
                <h3 className="text-lg font-semibold">Approved Companies</h3>
                <p className="text-2xl">
                  {companies.filter((c) => c.status === "approved").length}
                </p>
              </div>
              <div
                onClick={() =>
                  setActiveTab("projects") || setSubTab("completed")
                }
                className="bg-white p-6 rounded-xl shadow cursor-pointer"
              >
                <h3 className="text-lg font-semibold">Completed Projects</h3>
                <p className="text-2xl">
                  {projects.filter((p) => p.status === "completed").length}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Consultants */}
        {activeTab === "consultants" && (
          <div>
            <h2 className="text-2xl font-bold mb-4">Consultants</h2>
            <input
              type="text"
              placeholder="Search Consultants..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="border p-2 rounded mb-4 w-full"
            />
            {renderSubTabs([
              "all",
              "pending",
              "approved",
              "rejected",
              "inactive",
            ])}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {consultants
                .filter((c) =>
                  c.name.toLowerCase().includes(searchTerm.toLowerCase())
                )
                .filter(filterConsultants)
                .map((c) => (
                  <div
                    key={c._id}
                    className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition"
                  >
                    <h3 className="text-lg font-semibold">{c.name}</h3>
                    <p className="text-gray-600">{c.specialty}</p>
                    <p
                      className={`font-bold ${
                        c.status === "approved"
                          ? "text-green-600"
                          : "text-red-500"
                      }`}
                    >
                      Status: {c.status}
                    </p>
                    <p>Active: {c.active ? "Yes" : "No"}</p>
                    <div className="flex gap-2 mt-3 flex-wrap">
                      <button
                        onClick={() => navigate(`/admin/consultants/${c._id}`)}
                        className="px-3 py-1 bg-blue-600 text-white rounded"
                      >
                        View
                      </button>
                      {c.status !== "approved" && (
                        <button
                          onClick={() =>
                            updateConsultantStatus("approved", c._id)
                          }
                          className="px-3 py-1 bg-green-600 text-white rounded"
                        >
                          Approve
                        </button>
                      )}
                      {c.status !== "rejected" && c.status !== "approved" && (
                        <button
                          onClick={() =>
                            updateConsultantStatus("rejected", c._id)
                          }
                          className="px-3 py-1 bg-red-600 text-white rounded"
                        >
                          Reject
                        </button>
                      )}
                      <button
                        onClick={() => toggleConsultantActive(c._id)}
                        className="px-3 py-1 bg-blue-600 text-white rounded"
                      >
                        {c.active ? "Set Inactive" : "Set Active"}
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* Companies */}
        {activeTab === "companies" && (
          <div>
            <h2 className="text-2xl font-bold mb-4">Companies</h2>
            <input
              type="text"
              placeholder="Search Companies..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="border p-2 rounded mb-4 w-full"
            />
            {renderSubTabs([
              "all",
              "pending",
              "approved",
              "rejected",
              "inactive",
            ])}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {companies
                .filter((c) =>
                  c.name.toLowerCase().includes(searchTerm.toLowerCase())
                )
                .filter(filterCompanies)
                .map((c) => (
                  <div
                    key={c._id}
                    className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition"
                  >
                    <h3 className="text-lg font-semibold">{c.name}</h3>
                    <p className="text-gray-600">{c.industry}</p>
                    <p
                      className={`font-bold ${
                        c.status === "approved"
                          ? "text-green-600"
                          : "text-red-500"
                      }`}
                    >
                      Status: {c.status}
                    </p>
                    <p>Active: {c.active ? "Yes" : "No"}</p>
                    <div className="flex gap-2 mt-3 flex-wrap">
                      <button
                        onClick={() => navigate(`/admin/companies/${c._id}`)}
                        className="px-3 py-1 bg-blue-600 text-white rounded"
                      >
                        View
                      </button>
                      {c.status !== "approved" && (
                        <button
                          onClick={() => updateCompanyStatus("approved", c._id)}
                          className="px-3 py-1 bg-green-600 text-white rounded"
                        >
                          Approve
                        </button>
                      )}
                      {c.status !== "rejected" && c.status !== "approved" && (
                        <button
                          onClick={() => updateCompanyStatus("rejected", c._id)}
                          className="px-3 py-1 bg-red-600 text-white rounded"
                        >
                          Reject
                        </button>
                      )}
                      <button
                        onClick={() => toggleCompanyActive(c._id)}
                        className="px-3 py-1 bg-blue-600 text-white rounded"
                      >
                        {c.active ? "Set Inactive" : "Set Active"}
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* Projects */}
        {activeTab === "projects" && (
          <div>
            <h2 className="text-2xl font-bold mb-4">Projects</h2>
            {renderSubTabs([
              "all",
              "pending",
              "approved",
              "completed",
              "rejected",
            ])}

            {projects.filter(filterProjectsBySubTab).map((p) => (
              <div key={p._id} className="p-4 mb-4 bg-white rounded shadow">
                <h3 className="text-xl font-bold">{p.title}</h3>
                <p>
                  <b>Description:</b> {p.description}
                </p>
                <p>
                  <b>Purpose:</b> {p.purpose}
                </p>
                <p>
                  <b>Domain:</b> {p.domain}
                </p>
                <p>
                  <b>Deadline:</b>{" "}
                  {p.deadline
                    ? new Date(p.deadline).toLocaleDateString()
                    : "N/A"}
                </p>
                <p>
                  <b>Budget:</b> ${p.budget}
                </p>
                <p>
                  <b>Company:</b> {p.companyId?.name}
                </p>
                <p>
                  <b>Consultant:</b> {p.consultantId?.name || "Not assigned"}
                </p>

                {/* Status */}
                <p>
                  <b>Status:</b>{" "}
                  <span
                    className={
                      p.status === "approved"
                        ? "text-green-600 font-semibold"
                        : p.status === "rejected"
                        ? "text-red-600 font-semibold"
                        : "text-gray-600"
                    }
                  >
                    {p.status}
                  </span>
                </p>

                {/* Dropdown + Send button */}
                <div className="flex items-center gap-2 mt-2">
                  <select
                    value={
                      selectedConsultants[p._id] || p.consultantId?._id || ""
                    }
                    onChange={(e) =>
                      handleSelectConsultant(p._id, e.target.value)
                    }
                    className="border rounded px-2 py-1"
                  >
                    <option value="">Select Consultant</option>
                    {consultants
                      .filter((c) => c.status === "approved")
                      .map((c) => (
                        <option key={c._id} value={c._id}>
                          {c.name}
                        </option>
                      ))}
                  </select>

                  <button
                    onClick={async () => {
                      try {
                        const res = await fetch(
                          `http://localhost:5000/api/admin/projects/${p._id}/send`,
                          {
                            method: "PUT",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({
                              consultantId:
                                selectedConsultants[p._id] ||
                                p.consultantId?._id,
                            }),
                          }
                        );
                        const data = await res.json();
                        if (!res.ok)
                          throw new Error(data.error || "Failed to send");

                        setProjects((prev) =>
                          prev.map((proj) =>
                            proj._id === p._id
                              ? {
                                  ...proj,
                                  status: "pending",
                                  consultantId: data.consultant,
                                }
                              : proj
                          )
                        );
                      } catch (err) {
                        console.error("Send project error:", err);
                      }
                    }}
                    className="px-3 py-1 bg-purple-600 text-white rounded-lg"
                  >
                    Send
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
       {/* Chat */}
        {/* Messages */}
{activeTab === "messages" && (
  <div className="flex h-[calc(100vh-8rem)] gap-4">
    {/* User List Sidebar */}
    <div className="w-80 bg-white border rounded-lg shadow overflow-hidden flex flex-col">
      <div className="bg-blue-600 text-white p-4 font-semibold">
        <h2 className="text-xl">Messages</h2>
      </div>
      
      <div className="overflow-y-auto flex-1">
        {/* Consultants Section */}
        <div className="border-b">
          <h3 className="text-sm font-semibold text-gray-600 px-4 py-2 bg-gray-50">
            Consultants ({chatUsers.filter(u => u.userRole === "consultant").length})
          </h3>
          {chatUsers
            .filter(u => u.userRole === "consultant")
            .map((user) => (
              <div
                key={user._id}
                onClick={() => {
                  setActiveChat(user);
                }}
                className={`p-4 cursor-pointer border-b hover:bg-blue-50 transition ${
                  activeChat?._id === user._id
                    ? "bg-blue-100 border-l-4 border-l-blue-600"
                    : ""
                }`}
              >
                <div className="font-semibold text-gray-800">{user.name}</div>
                <div className="text-sm text-gray-500">{user.email}</div>
              </div>
            ))}
        </div>

        {/* Companies Section */}
        <div>
          <h3 className="text-sm font-semibold text-gray-600 px-4 py-2 bg-gray-50">
            Companies ({chatUsers.filter(u => u.userRole === "company").length})
          </h3>
          {chatUsers
            .filter(u => u.userRole === "company")
            .map((user) => (
              <div
                key={user._id}
                onClick={() => {
                  setActiveChat(user);
                }}
                className={`p-4 cursor-pointer border-b hover:bg-blue-50 transition ${
                  activeChat?._id === user._id
                    ? "bg-blue-100 border-l-4 border-l-blue-600"
                    : ""
                }`}
              >
                <div className="font-semibold text-gray-800">{user.name}</div>
                <div className="text-sm text-gray-500">{user.email}</div>
              </div>
            ))}
        </div>
      </div>
    </div>

    {/* Chat Window */}
    <div className="flex-1 bg-white border rounded-lg shadow overflow-hidden">
      {!admin ? (
        <div className="flex items-center justify-center h-full text-red-500">
          <p>Admin not logged in. Please refresh and log in again.</p>
        </div>
      ) : !activeChat ? (
        <div className="flex items-center justify-center h-full text-gray-500">
          <div className="text-center">
            <svg className="w-20 h-20 mx-auto mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            <p className="text-lg">Select a user to start chatting</p>
          </div>
        </div>
      ) : (
        <Chat
          currentUser={admin}
          chatUser={activeChat}
          currentUserRole="admin"
          chatUserRole={activeChat.userRole}
        />
      )}
    </div>
  </div>
)}


      </main>
    </div>
  );
}
