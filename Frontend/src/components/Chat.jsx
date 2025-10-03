// import React, { useEffect, useState, useRef } from "react";
// import axios from "axios";

// const Chat = ({ chatUser, chatUserRole }) => {
//   const [messages, setMessages] = useState([]);
//   const [newMessage, setNewMessage] = useState("");
//   const [loading, setLoading] = useState(true);
//   const scrollRef = useRef();

//   // Normalize chatUser
//   const resolvedWrapper = chatUser && chatUser.chatUser ? chatUser : null;
//   const resolvedChatUser = resolvedWrapper ? resolvedWrapper.chatUser : chatUser || null;

//   // ✅ FIX: remove propChatUserId (not defined)
//   const chatUserId =
//     (resolvedChatUser && (resolvedChatUser._id || resolvedChatUser.id)) ||
//     (resolvedWrapper && resolvedWrapper.chatUserId) ||
//     null;

//   const chatUserRoleResolved =
//     (resolvedChatUser && resolvedChatUser.role) ||
//     chatUserRole ||
//     (resolvedWrapper && resolvedWrapper.chatUserRole) ||
//     null;

//   // Get logged in user (company/admin/consultant)
//   const getCurrentUser = () => {
//     if (localStorage.getItem("company")) return JSON.parse(localStorage.getItem("company"));
//     if (localStorage.getItem("admin")) return JSON.parse(localStorage.getItem("admin"));
//     if (localStorage.getItem("consultant")) return JSON.parse(localStorage.getItem("consultant"));
//     return null;
//   };

//   const currentUser = getCurrentUser();
//   const loggedInId = currentUser?._id || null;
//   const currentUserRole =
//     localStorage.getItem("company")
//       ? "company"
//       : localStorage.getItem("admin")
//       ? "admin"
//       : localStorage.getItem("consultant")
//       ? "consultant"
//       : null;

//   console.log("Chat initialized:", {
//     currentUser,
//     chatUser,
//     loggedInId,
//     chatUserId,
//     currentUserRole,
//     chatUserRole: chatUserRoleResolved,
//   });

//   // Fetch messages
//   useEffect(() => {
//     if (!loggedInId || !chatUserId) {
//       console.log("Missing IDs - cannot fetch messages yet");
//       setLoading(false);
//       return;
//     }

//     const fetchMessages = async () => {
//       try {
//         const res = await axios.get(
//           `http://localhost:5000/api/messages/between/${loggedInId}/${chatUserId}`
//         );
//         setMessages(res.data);
//       } catch (err) {
//         console.error("Failed to fetch messages:", err.response?.data || err.message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchMessages();
//   }, [loggedInId, chatUserId]);

//   // Scroll to bottom
//   useEffect(() => {
//     scrollRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages]);

//   // Send message
//   const handleSend = async () => {
//     if (!newMessage.trim()) return;

//     try {
//       const res = await axios.post("http://localhost:5000/api/messages", {
//         message: newMessage,
//         senderId: loggedInId,
//         senderRole: currentUserRole,
//         receiverId: chatUserId,
//         receiverRole: chatUserRoleResolved,
//       });

//       setMessages((prev) => [...prev, res.data]);
//       setNewMessage("");
//     } catch (err) {
//       console.error("Failed to send message:", err.response?.data || err.message);
//     }
//   };

//   if (!currentUser || !currentUser._id) {
//     return (
//       <div className="flex justify-center items-center h-64 text-red-500">
//         <p>Cannot load chat: User not logged in.</p>
//       </div>
//     );
//   }

//   if (!chatUserId) {
//     return (
//       <div className="flex justify-center items-center h-64 text-gray-500">
//         <p>Loading chat user... Please wait.</p>
//       </div>
//     );
//   }

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-64">
//         <p className="text-gray-500">Loading messages...</p>
//       </div>
//     );
//   }

//   return (
//     <div className="flex flex-col h-full max-w-2xl mx-auto border rounded-lg shadow-lg overflow-hidden">
//       <div className="bg-blue-600 text-white p-4 font-semibold text-lg">
//         Chat with {resolvedChatUser?.name || "User"}
//       </div>

//       <div className="flex-1 p-4 bg-gray-50 overflow-y-auto space-y-4">
//         {messages.length === 0 && (
//           <p className="text-gray-400 text-center">No messages yet. Start the conversation!</p>
//         )}

//         {messages.map((msg) => {
//           const senderIdStr = msg.senderId?._id || msg.senderId;
//           const isSender = senderIdStr?.toString() === loggedInId?.toString();

//           return (
//             <div
//               key={msg._id}
//               ref={scrollRef}
//               className={`flex ${isSender ? "justify-end" : "justify-start"}`}
//             >
//               <div
//                 className={`p-3 rounded-lg max-w-xs break-words ${
//                   isSender
//                     ? "bg-blue-500 text-white rounded-br-none"
//                     : "bg-gray-200 text-gray-800 rounded-bl-none"
//                 }`}
//               >
//                 <p className="text-sm">{msg.message}</p>
//                 <p className="text-xs mt-1 opacity-75">
//                   {new Date(msg.createdAt).toLocaleTimeString([], {
//                     hour: "2-digit",
//                     minute: "2-digit",
//                   })}
//                 </p>
//               </div>
//             </div>
//           );
//         })}
//       </div>

//       <div className="flex p-4 border-t bg-white">
//         <input
//           type="text"
//           placeholder="Type a message..."
//           className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
//           value={newMessage}
//           onChange={(e) => setNewMessage(e.target.value)}
//           onKeyDown={(e) => e.key === "Enter" && handleSend()}
//         />
//         <button
//           onClick={handleSend}
//           className="ml-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
//         >
//           Send
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Chat;



import React, { useEffect, useState, useRef } from "react";
import axios from "axios";

const Chat = ({ chatUser, chatUserRole }) => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const scrollRef = useRef();

  // Extract chatUser info directly
  const chatUserId = chatUser?._id || null;
  const chatUserRoleResolved = chatUser?.role || chatUserRole || null;

  // Get logged in user (company/admin/consultant)
  const getCurrentUser = () => {
    if (localStorage.getItem("company")) return JSON.parse(localStorage.getItem("company"));
    if (localStorage.getItem("admin")) return JSON.parse(localStorage.getItem("admin"));
    if (localStorage.getItem("consultant")) return JSON.parse(localStorage.getItem("consultant"));
    return null;
  };

  const currentUser = getCurrentUser();
  const loggedInId = currentUser?._id || null;
  const currentUserRole =
    localStorage.getItem("company")
      ? "company"
      : localStorage.getItem("admin")
      ? "admin"
      : localStorage.getItem("consultant")
      ? "consultant"
      : null;

  console.log("Chat initialized:", {
    currentUser,
    chatUser,
    loggedInId,
    chatUserId,
    currentUserRole,
    chatUserRole: chatUserRoleResolved,
  });

  // Fetch messages
  useEffect(() => {
    if (!loggedInId || !chatUserId) {
      console.log("Missing IDs - cannot fetch messages yet");
      setLoading(false);
      return;
    }

    const fetchMessages = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/messages/between/${loggedInId}/${chatUserId}`
        );
        setMessages(res.data);
      } catch (err) {
        console.error("Failed to fetch messages:", err.response?.data || err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMessages();
  }, [loggedInId, chatUserId]);

  // Scroll to bottom on new messages
  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Send message
  const handleSend = async () => {
    if (!newMessage.trim()) return;

    try {
      const res = await axios.post("http://localhost:5000/api/messages", {
        message: newMessage,
        senderId: loggedInId,
        senderRole: currentUserRole,
        receiverId: chatUserId,
        receiverRole: chatUserRoleResolved,
      });

      setMessages((prev) => [...prev, res.data]);
      setNewMessage("");
    } catch (err) {
      console.error("Failed to send message:", err.response?.data || err.message);
    }
  };

  // Handle no user
  if (!currentUser || !currentUser._id) {
    return (
      <div className="flex justify-center items-center h-64 text-red-500">
        <p>Cannot load chat: User not logged in.</p>
      </div>
    );
  }

  // Handle no chat target
  if (!chatUserId) {
    return (
      <div className="flex justify-center items-center h-64 text-gray-500">
        <p>Loading chat user... Please wait.</p>
      </div>
    );
  }

  // Handle loading
  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-gray-500">Loading messages...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full max-w-2xl mx-auto border rounded-lg shadow-lg overflow-hidden">
      {/* Chat Header */}
      <div className="bg-blue-600 text-white p-4 font-semibold text-lg">
        Chat with {chatUser?.name || "User"}
      </div>

      {/* Messages */}
      <div className="flex-1 p-4 bg-gray-50 overflow-y-auto space-y-4">
        {messages.length === 0 && (
          <p className="text-gray-400 text-center">No messages yet. Start the conversation!</p>
        )}

        {messages.map((msg) => {
          const senderIdStr = msg.senderId?._id || msg.senderId;
          const isSender = senderIdStr?.toString() === loggedInId?.toString();

          return (
            <div
              key={msg._id}
              ref={scrollRef}
              className={`flex ${isSender ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`p-3 rounded-lg max-w-xs break-words ${
                  isSender
                    ? "bg-blue-500 text-white rounded-br-none"
                    : "bg-gray-200 text-gray-800 rounded-bl-none"
                }`}
              >
                <p className="text-sm">{msg.message}</p>
                <p className="text-xs mt-1 opacity-75">
                  {new Date(msg.createdAt).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Input */}
      <div className="flex p-4 border-t bg-white">
        <input
          type="text"
          placeholder="Type a message..."
          className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <button
          onClick={handleSend}
          className="ml-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default Chat;

