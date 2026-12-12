require("dotenv").config();
const mongoose = require("mongoose");
const User = require("../model/userSchema");
const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");
    const existingAdmin = await User.findOne({ role: "ADMIN" });
    if (existingAdmin) {
      console.log("An ADMIN already exists:", existingAdmin.email);
      await mongoose.disconnect();
      return;
    }
    const admin = new User({
      name: process.env.ADMIN_NAME,
      email: process.env.ADMIN_EMAIL,
      password: process.env.ADMIN_PASSWORD,
      age: Number(process.env.ADMIN_AGE),
      role: "ADMIN"
    });
    await admin.save();
    console.log("Admin created:", admin.email);
    await mongoose.disconnect();
  } catch (error) {
    console.log("Admin creation failed:", error.message);
    await mongoose.disconnect();
    process.exit(1);
  }
};
createAdmin();
