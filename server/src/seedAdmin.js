import "dotenv/config";
import dns from "node:dns";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import User from "./models/User.js";

async function seedAdmin() {
  if (process.env.MONGODB_URI?.startsWith("mongodb+srv://")) {
    dns.setServers(["8.8.8.8", "1.1.1.1"]);
  }

  await mongoose.connect(process.env.MONGODB_URI);
  const password = await bcrypt.hash("Admin@123", 12);

  await User.updateOne(
    { email: "admin@caredesk.com" },
    {
      $set: {
        name: "Aarav Sharma",
        password,
        role: "admin",
        status: "online",
        specialty: "Platform Administration",
        isActive: true,
      },
    },
    { upsert: true },
  );

  console.log("Admin account ready: admin@caredesk.com / Admin@123");
}

seedAdmin()
  .catch((error) => {
    console.error("Admin seed failed:", error.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
