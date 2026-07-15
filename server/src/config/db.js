import dns from "node:dns";
import mongoose from "mongoose";

export async function connectDatabase() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is missing. Add it to server/.env");
  if (uri.startsWith("mongodb+srv://")) {
    dns.setServers(["8.8.8.8", "1.1.1.1"]);
  }
  const connection = await mongoose.connect(uri);
  console.log(`MongoDB connected: ${connection.connection.host}/${connection.connection.name}`);
}
