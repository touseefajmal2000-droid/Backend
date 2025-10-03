//============ ConsultantChatPage.jsx - Updated ============
import React, { useEffect, useState } from "react";
import Chat from "../components/Chat";
import axios from "axios";

const ConsultantChatPage = () => {
  const [consultant, setConsultant] = useState(null);
  const [admin, setAdmin] = useState(null);
  const [lastMessage, setLastMessage] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load consultant from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("consultant");
    if (stored) {
      const consultantData = JSON.parse(stored);
      console.log("Consultant loaded:", consultantData);
      setConsultant(consultantData);
    }
  }, []);

  // Fetch admin info and last message
  useEffect(() => {
    const fetchData = async () => {
      try {
        const adminRes = await axios.get("http://localhost:5000/api/messages/admin-info");
        setAdmin(adminRes.data);
        
        if (consultant) {
          // Fetch messages to get the last one
          const messagesRes = await axios.get(
            `http://localhost:5000/api/messages/between/${consultant._id}/${adminRes.data._id}`
          );
          const messages = messagesRes.data;
          if (messages.length > 0) {
            setLastMessage(messages[messages.length - 1]);
          }
        }
      } catch (err) {
        console.error("Failed to fetch data:", err.response?.data || err.message);
      } finally {
        setLoading(false);
      }
    };
    
    if (consultant) {
      fetchData();
      // Poll for new messages every 3 seconds
      const interval = setInterval(fetchData, 3000);
      return () => clearInterval(interval);
    }
  }, [consultant]);

  const getTimeAgo = (date) => {
    const seconds = Math.floor((new Date() - date) / 1000);
    if (seconds < 60) return 'Just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return new Date(date).toLocaleDateString();
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-gray-500">Loading chat...</p>
      </div>
    );
  }

  if (!consultant || !admin) {
    return (
      <div className="flex justify-center items-center h-screen text-red-500">
        Cannot load chat: User not found. Please log in again.
      </div>
    );
  }

  return (
    <div className="flex h-screen">
      {/* Admin Card - Shows only when there are messages */}
      {lastMessage && (
        <div className="w-80 bg-gray-50 border-r p-4">
          <h2 className="text-lg font-bold mb-4">Messages</h2>
          <div className="bg-white rounded-lg shadow p-4 cursor-pointer hover:bg-blue-50 transition">
            <div className="flex justify-between items-start mb-2">
              <div className="font-semibold text-gray-800">{admin.name}</div>
              <span className="text-xs text-gray-500">
                {getTimeAgo(new Date(lastMessage.createdAt))}
              </span>
            </div>
            <div className="text-sm text-gray-600 truncate">
              {lastMessage.senderId?.toString() === consultant._id.toString() || 
               lastMessage.senderId?._id?.toString() === consultant._id.toString()
                ? `You: ${lastMessage.message}`
                : lastMessage.message}
            </div>
            <div className="mt-2 text-xs text-green-600 font-medium">Admin</div>
          </div>
        </div>
      )}
      
      {/* Chat Area */}
      <div className="flex-1 p-4">
        <Chat 
          currentUser={consultant} 
          chatUser={admin} 
          currentUserRole="consultant"
          chatUserRole="admin"
        />
      </div>
    </div>
  );
};

export default ConsultantChatPage;


