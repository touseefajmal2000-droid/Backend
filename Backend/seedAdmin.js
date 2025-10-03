const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");
const User = require("./models/User");

// Load environment variables
dotenv.config();

const MONGO_URI = process.env.MONGO_URI;

mongoose.connect(MONGO_URI)
  .then(async () => {
    console.log("✅ DB Connected");

    const email = "admin@test.com";
    const password = "admin@123";

    // Check if admin already exists
    let admin = await User.findOne({ email });
    if (admin) {
      console.log("⚠️ Admin already exists:", admin.email);
      return mongoose.connection.close();
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    admin = new User({
      name: "Super Admin",
      email,
      password: hashedPassword,
      role: "admin",         // ✅ important
      phone: "03000000000",  // optional
    });

    await admin.save();
    console.log("✅ Default Admin Created:", admin.email);

    mongoose.connection.close();
  })
  .catch((err) => {
    console.error("❌ Error:", err);
    mongoose.connection.close();
  });
