import express from "express";
import cookieParser from "cookie-parser";
import compress from "compression";
import cors from "cors";
import helmet from "helmet";

// Routes
import userRoutes from "./routes/users.routes.js";
import authRoutes from "./routes/auth.routes.js";
import contactRoutes from "./routes/contacts.routes.js";
import educationRoutes from "./routes/educations.routes.js";
import projectRoutes from "./routes/projects.routes.js";

const app = express();

// ✅ Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(compress());
app.use(helmet());
app.use(cors());

// ✅ Routes with proper prefixes
app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/contacts", contactRoutes);
app.use("/api/educations", educationRoutes);
app.use("/api/projects", projectRoutes);

// ✅ Default route
app.get("/", (req, res) => {
  res.json({ message: "Welcome to my portfolio application" });
});

// ✅ Error handling middleware
app.use((err, req, res, next) => {
  console.error("Error:", err);
  if (err.name === "UnauthorizedError") {
    res.status(401).json({ error: err.name + ": " + err.message });
  } else {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

export default app;