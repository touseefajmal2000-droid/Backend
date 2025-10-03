// const mongoose = require("mongoose");

// const messageSchema = new mongoose.Schema(
//   {
//     message: { type: String, required: true },

//     senderId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
//     senderRole: { type: String, enum: ["admin", "consultant", "company", "user"], required: true },

//     receiverId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
//     receiverRole: { type: String, enum: ["admin", "consultant", "company", "user"], required: true },
//   },
//   { timestamps: true }
// );

// module.exports = mongoose.model("Message", messageSchema);


// models/Message.js
const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema(
  {
    message: { type: String, required: true },

    // --- Sender Information ---
    senderId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      refPath: "senderModel", // Dynamic reference based on the senderModel field
    },
    senderModel: {
      type: String,
      required: true,
      // The actual Mongoose model names. Based on your code, the admin for chat is in the "User" collection.
      enum: ["User", "Company", "Consultant"], 
    },

    // --- Receiver Information ---
    receiverId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      refPath: "receiverModel", // Dynamic reference based on the receiverModel field
    },
    receiverModel: {
      type: String,
      required: true,
      enum: ["User", "Company", "Consultant"],
    },

    // --- Frontend Role Identifiers ---
    // Kept for convenience in the frontend code
    senderRole: { type: String, enum: ["admin", "consultant", "company", "user"], required: true },
    receiverRole: { type: String, enum: ["admin", "consultant", "company", "user"], required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Message", messageSchema);