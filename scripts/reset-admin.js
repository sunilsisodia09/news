
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

async function resetAdminPassword() {
  try {
    const mongoUri = process.env.MONGODB_URI?.trim();
    const username = process.env.ADMIN_USERNAME?.trim().toLowerCase();
    const password = process.env.ADMIN_PASSWORD;

    if (!mongoUri || !username || !password) {
      throw new Error(
        "MONGODB_URI, ADMIN_USERNAME or ADMIN_PASSWORD is missing in .env.local"
      );
    }

    console.log("Connecting to MongoDB...");

    await mongoose.connect(mongoUri);

    const db = mongoose.connection.db;

    if (!db) {
      throw new Error("MongoDB database not available.");
    }

    // Generate a secure bcrypt password hash
    const passwordHash = await bcrypt.hash(password, 12);

    // Admin model's default MongoDB collection name
    const admins = db.collection("admins");

    // Create admin if missing, otherwise update its password
    const result = await admins.updateOne(
      { username },
      {
        $set: {
          username,
          passwordHash,
        },
      },
      { upsert: true }
    );

    console.log("Admin password reset successful.");
    console.log("Username:", username);
    console.log("Matched:", result.matchedCount);
    console.log("Modified:", result.modifiedCount);
    console.log("Created:", result.upsertedCount);

  } catch (error) {
    console.error("Admin password reset failed:", error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

resetAdminPassword();
