require("dotenv").config({ path: "./.env" });
const mongoose = require("mongoose");

const User = require("../models/user");

const createseedAdminAccount = async () => {
  try {
    const mongoURL = process.env.MONGODB_URL_LOCAL;
    const AdminEmail = process.env.ADMIN_EMAIL;
    const AdminPassword = process.env.ADMIN_PASSWORD;
    // connect to mongodb
    await mongoose.connect(mongoURL, {});

    console.log("Database Connected");

    // check if admin already exists
    const existingAdmin = await User.findOne({ role: "admin" });
    if (existingAdmin) {
      console.log("Admin Account already exists");
      return;
    }

    //create a admin account

    const admin = new User({
      name: "Admin",
      email: AdminEmail,
      password: AdminPassword,
      mobile: 1234567891,
      role: "admin",
    });

    //save admin (bcrypt pre-save hook hash password)
    await admin.save();
    console.log("Admin account created sucessflly");
  } catch (err) {
    console.error("Failed to seed admin account:", err);
  } finally {
    await mongoose.disconnect();
    console.log("Database disconnected");
  }
};

createseedAdminAccount();
