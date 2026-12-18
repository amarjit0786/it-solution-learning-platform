require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("../config/db");
const User = require("../models/User");

const createAdmin = async () => {
  try {
    const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

    if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
      throw new Error("Admin enviroment variable are missing");
    }

    if (ADMIN_PASSWORD.length < 6) {
      throw new Error("Admin password must be at least 12 charachters ");
    }
    // connect to mongoDB
    await connectDB();
    // normalize email
    const email = ADMIN_EMAIL.trim().toLowerCase();
    // check existing account
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      if (existingUser.role === "admin") {
        console.log("Admin account already exists.");
        return;
      }

      throw new Error(
        "this email already belong to a non-admin account. Use another email.",
      );
    }

    // create Admin account
    const admin = await User.create({
      name: ADMIN_NAME.trim(),
      email,
      password: ADMIN_PASSWORD,
      role: "admin",
    });
    // success message
    console.log("Admin account create succesfully!");
    console.log("Admin Name:", admin.name);
    console.log("Admin Email: ", admin.email);
    console.log("Admin role: ", admin.role);
  } catch (error) {
    console.error("Admin Creation Failed:", error.message);
    process.existCode = 1;
  } finally {
    // close database connection
    if (mongoose.connection.readyState === 1) {
      await mongoose.connection.close();
      console.log("mongoDB connection closed");
    }
  }
};

createAdmin();
