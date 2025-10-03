import React, { useState, useEffect } from "react";
import axios from "axios";

const CompanyConsultants = ({ company }) => {
  const [consultants, setConsultants] = useState([]);
  const [selectedConsultant, setSelectedConsultant] = useState(null);
  const [hireMessage, setHireMessage] = useState("");
  const [chats, setChats] = useState([]);
  const [chatMessage, setChatMessage] = useState("");
  const [hireRequests, setHireRequests] = useState([]);

  useEffect(() => {
    fetchConsultants();
    fetchHireRequests();
  }, []);

  const fetchConsultants = async () => {
    const res = await axios.get("http://localhost:5000/api/consultants/approved");
    setConsultants(res.data);
  };

  const fetchHireRequests = async () => {
    const res = await axios.get(`http://localhost:5000/api/hire/company/${company._id}`);
    setHireRequests(res.data);
  };

  const sendHireRequest = async (consultantId) => {
    if (!hireMessage) return alert("Enter a message");
    const res = await axios.post("http://localhost:5000/api/hire", {
      companyId: company._id,
      consultantId,
      message: hireMessage,
    });
    alert(res.data.message);
    setHireMessage("");
    fetchHireRequests();
  };

  const openChat = async (hireRequestId) => {
    setSelectedConsultant(hireRequestId);
    const res = await axios.get(`http://localhost:5000/api/hire/chat/${hireRequestId}`);
    setChats(res.data);
  };

  const sendChatMessage = async () => {
    if (!chatMessage) return;
    const res = await axios.post("http://localhost:5000/api/hire/chat", {
      hireRequestId: selectedConsultant,
      sender: "company",
      message: chatMessage,
    });
    setChats([...chats, res.data.chatMessage]);
    setChatMessage("");
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Approved Consultants</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {consultants.map((c) => (
          <div key={c._id} className="border p-4 rounded shadow">
            <h3 className="font-bold">{c.name}</h3>
            <p>{c.service}</p>
            <p>{c.email}</p>
            <textarea
              placeholder="Message for hire"
              value={hireMessage}
              onChange={(e) => setHireMessage(e.target.value)}
              className="w-full border rounded p-1 mt-2"
            />
            <button
              onClick={() => sendHireRequest(c._id)}
              className="mt-2 bg-green-600 text-white p-1 rounded hover:bg-green-700"
            >
              Hire
            </button>
          </div>
        ))}
      </div>

      <h2 className="text-2xl font-bold mt-8 mb-4">Your Hire Requests / Chat</h2>
      <div className="space-y-4">
        {hireRequests.map((hr) => (
          <div key={hr._id} className="border p-3 rounded shadow">
            <p>Consultant: {hr.consultant.name}</p>
            <p>Status: {hr.status}</p>
            <button
              onClick={() => openChat(hr._id)}
              className="mt-1 bg-blue-600 text-white p-1 rounded hover:bg-blue-700"
            >
              Open Chat
            </button>
          </div>
        ))}
      </div>

      {selectedConsultant && (
        <div className="mt-4 border p-4 rounded">
          <h3 className="font-bold mb-2">Chat</h3>
          <div className="h-64 overflow-y-auto border p-2 mb-2">
            {chats.map((m, idx) => (
              <p key={idx} className={m.sender === "company" ? "text-right" : "text-left"}>
                <span className="font-bold">{m.sender}:</span> {m.message}
              </p>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              value={chatMessage}
              onChange={(e) => setChatMessage(e.target.value)}
              className="flex-1 border rounded p-1"
              placeholder="Type a message..."
            />
            <button
              onClick={sendChatMessage}
              className="bg-blue-600 text-white p-1 rounded hover:bg-blue-700"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CompanyConsultants;
