// controllers/messageController.js
const Message = require("../models/Message");

exports.createMessage = async (req, res) => {
  try {
    const { company, sender, text } = req.body;

    if (!sender) return res.status(400).json({ error: "Sender is required" });

    const message = new Message({
      company,
      sender, // <-- "admin" OR "company"
      text,
    });

    await message.save();
    res.status(201).json(message);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
