import config from "./config/config.js";
import app from "./server/express.js"; // express.js sets up middleware and routes
import mongoose from "mongoose";

// Use native promises
mongoose.Promise = global.Promise;

// MongoDB connection using async/await
async function connectDB() {
  try {
    await mongoose.connect(config.mongoUri);
    console.log("✅ Connected to MongoDB successfully");
  } catch (err) {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1); // Exit the process if DB connection fails
  }
}

// Call the DB connection function
connectDB();

// Simple test route
app.get("/", (req, res) => {
  res.json({ message: "Welcome to my portfolio application" });
});

// Start server
app.listen(config.port, (err) => {
  if (err) {
    console.error("❌ Server failed to start:", err);
  } else {
    console.info(`🚀 Server started on port ${config.port}`);
  }
});