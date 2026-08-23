import express from "express";
import cors from "cors";

const app = express();

// Allow the backend to receive JSON data.
app.use(express.json());

// Allow requests from the frontend during development.
app.use(cors());

// Simple route used to check whether the backend is working.
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Task Manager API is running"
  });
});

export default app;