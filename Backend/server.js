const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
const dotenv = require("dotenv");

// Routers
const consultantRoutes = require("./routes/consultants");       // registration/profile
const consultantAuthRoutes = require("./routes/consultantAuth"); // login/password
const companyRoutes = require("./routes/company");               // chat system
const hiringRoutes = require("./routes/hiring");                 // hiring system
const adminRoutes = require("./routes/admin");                   // admin-related
const adminAuthRoutes = require("./routes/adminAuth");           // admin login/password
const messagesRouter = require("./routes/message");

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded files
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
app.use("/api/consultants", consultantRoutes);        
app.use("/api/consultantAuth", consultantAuthRoutes); 
app.use("/api/company", companyRoutes);                  
app.use("/api/hiring", hiringRoutes);                 
app.use("/api/admin", adminRoutes);                   // admin main routes
app.use("/api/admin/auth", adminAuthRoutes);          // admin auth routes
app.use("/api/messages", messagesRouter);

// Catch-all 404
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// MongoDB connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB connected"))
.catch(err => console.error("❌ MongoDB connection error:", err));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
