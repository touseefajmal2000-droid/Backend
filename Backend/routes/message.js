// const express = require("express");
// const mongoose = require("mongoose");
// const router = express.Router();
// const Message = require("../models/Message");
// const User = require("../models/User");

// // Helper: check if ObjectId is valid
// const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

// // ---------------- Send a message ----------------
// router.post("/", async (req, res) => {
//   try {
//     const { message, senderId, senderRole, receiverId, receiverRole } = req.body;

//     if (!message || !senderId || !receiverId || !senderRole || !receiverRole) {
//       return res.status(400).json({ message: "All fields are required" });
//     }
//     if (!isValidObjectId(senderId) || !isValidObjectId(receiverId)) {
//       return res.status(400).json({ message: "Invalid sender or receiver ID" });
//     }

//     const newMessage = new Message({
//       message,
//       senderId,
//       senderRole,
//       receiverId,
//       receiverRole,
//     });

//     const saved = await newMessage.save();

//     // Populate both sender and receiver from User collection
//     await saved.populate("senderId", "name email role");
//     await saved.populate("receiverId", "name email role");

//     res.status(201).json(saved);
//   } catch (err) {
//     console.error("Error sending message:", err);
//     res.status(500).json({ message: "Failed to send message", error: err.message });
//   }
// });

// // ---------------- Fetch messages between two users ----------------
// router.get("/between/:user1/:user2", async (req, res) => {
//   try {
//     const { user1, user2 } = req.params;

//     if (!isValidObjectId(user1) || !isValidObjectId(user2)) {
//       return res.status(400).json({ message: "Invalid user IDs" });
//     }

//     const messages = await Message.find({
//       $or: [
//         { senderId: user1, receiverId: user2 },
//         { senderId: user2, receiverId: user1 },
//       ],
//     })
//       .sort({ createdAt: 1 })
//       .populate("senderId", "name email role")
//       .populate("receiverId", "name email role");

//     res.json(messages);
//   } catch (err) {
//     console.error("Error fetching messages:", err);
//     res.status(500).json({ message: "Failed to fetch messages", error: err.message });
//   }
// });

// // ---------------- Fetch all admin messages ----------------
// router.get("/admin/:adminId", async (req, res) => {
//   try {
//     const { adminId } = req.params;

//     if (!isValidObjectId(adminId)) {
//       return res.status(400).json({ message: "Invalid admin ID" });
//     }

//     const messages = await Message.find({
//       $or: [{ senderId: adminId }, { receiverId: adminId }],
//     })
//       .sort({ createdAt: 1 })
//       .populate("senderId", "name email role")
//       .populate("receiverId", "name email role");

//     res.json(messages);
//   } catch (err) {
//     console.error("Error fetching admin messages:", err);
//     res.status(500).json({ message: "Failed to fetch admin messages", error: err.message });
//   }
// });

// // ---------------- Fetch admin info ----------------
// router.get("/admin-info", async (req, res) => {
//   try {
//     const admin = await User.findOne({ role: "admin" }).select("-password");
//     if (!admin) return res.status(404).json({ message: "Admin not found" });
//     res.json(admin);
//   } catch (err) {
//     console.error("Error fetching admin info:", err);
//     res.status(500).json({ message: "Server error" });
//   }
// });

// // ---------------- Fetch any chat user by ID ----------------
// router.get("/chat-user/:id", async (req, res) => {
//   try {
//     const { id } = req.params;

//     const chatUser = await User.findById(id).select("-password");

//     if (!chatUser) {
//       return res.status(404).json({ message: "Chat user not found" });
//     }

//     res.json({
//       chatUser,
//       chatUserId: chatUser._id,
//       chatUserRole: chatUser.role,
//     });
//   } catch (err) {
//     console.error("Error in /chat-user/:id", err);
//     res.status(500).json({ message: "Server error" });
//   }
// });

// module.exports = router;



// routes/message.js
const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();
const Message = require("../models/Message");
const User = require("../models/User");

// Helper: check if ObjectId is valid
const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

// Helper: Maps the frontend role string to the correct backend Mongoose Model name
const roleToModel = (role) => {
  switch (role) {
    case "admin":
      return "User"; // Your '/admin-info' route confirms the admin is a User
    case "company":
      return "Company";
    case "consultant":
      return "Consultant";
    case "user":
      return "User";
    default:
      return null;
  }
};

// ---------------- Send a message ----------------
router.post("/", async (req, res) => {
  try {
    const { message, senderId, senderRole, receiverId, receiverRole } = req.body;

    if (!message || !senderId || !receiverId || !senderRole || !receiverRole) {
      return res.status(400).json({ message: "All fields are required" });
    }
    if (!isValidObjectId(senderId) || !isValidObjectId(receiverId)) {
      return res.status(400).json({ message: "Invalid sender or receiver ID" });
    }

    // Get the correct Mongoose model names from the roles
    const senderModel = roleToModel(senderRole);
    const receiverModel = roleToModel(receiverRole);

    if (!senderModel || !receiverModel) {
      return res.status(400).json({ message: "Invalid sender or receiver role" });
    }

    const newMessage = new Message({
      message,
      senderId,
      senderRole,
      senderModel,  // Save the sender's model name
      receiverId,
      receiverRole,
      receiverModel, // Save the receiver's model name
    });

    const saved = await newMessage.save();

    // Populate will now work correctly for any user type
    await saved.populate("senderId", "name email");
    await saved.populate("receiverId", "name email");

    res.status(201).json(saved);
  } catch (err) {
    console.error("Error sending message:", err);
    res.status(500).json({ message: "Failed to send message", error: err.message });
  }
});

// ---------------- Fetch messages between two users ----------------
router.get("/between/:user1/:user2", async (req, res) => {
  try {
    const { user1, user2 } = req.params;

    if (!isValidObjectId(user1) || !isValidObjectId(user2)) {
      return res.status(400).json({ message: "Invalid user IDs" });
    }

    const messages = await Message.find({
      $or: [
        { senderId: user1, receiverId: user2 },
        { senderId: user2, receiverId: user1 },
      ],
    })
      .sort({ createdAt: 1 })
      .populate("senderId", "name email role")
      .populate("receiverId", "name email role");

    res.json(messages);
  } catch (err) {
    console.error("Error fetching messages:", err);
    res.status(500).json({ message: "Failed to fetch messages", error: err.message });
  }
});

// ---------------- Fetch all admin messages ----------------
router.get("/admin/:adminId", async (req, res) => {
  try {
    const { adminId } = req.params;

    if (!isValidObjectId(adminId)) {
      return res.status(400).json({ message: "Invalid admin ID" });
    }

    const messages = await Message.find({
      $or: [{ senderId: adminId }, { receiverId: adminId }],
    })
      .sort({ createdAt: 1 })
      .populate("senderId", "name email role")
      .populate("receiverId", "name email role");

    res.json(messages);
  } catch (err) {
    console.error("Error fetching admin messages:", err);
    res.status(500).json({ message: "Failed to fetch admin messages", error: err.message });
  }
});

// ---------------- Fetch admin info ----------------
router.get("/admin-info", async (req, res) => {
  try {
    const admin = await User.findOne({ role: "admin" }).select("-password");
    if (!admin) return res.status(404).json({ message: "Admin not found" });
    res.json(admin);
  } catch (err) {
    console.error("Error fetching admin info:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ---------------- Fetch any chat user by ID ----------------
router.get("/chat-user/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const chatUser = await User.findById(id).select("-password");
    if (!chatUser) {
      return res.status(404).json({ message: "Chat user not found" });
    }
    res.json({
      chatUser,
      chatUserId: chatUser._id,
      chatUserRole: chatUser.role,
    });
  } catch (err)
 {
    console.error("Error in /chat-user/:id", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;