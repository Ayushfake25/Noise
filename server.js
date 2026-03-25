import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";
import uploadRoutes from "./routes/uploadRoutes.js";

dotenv.config();

const app = express();

app.use(cors({
  origin: process.env.ALLOWED_ORIGINS?.split(",") || "*",
}));
app.use(morgan("dev"));
app.use(express.json());

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB connected"))
.catch((err) => console.error("Mongo connection error:", err.message));

app.get("/api/ping", (req, res) => {
  res.json({ message: "pong" });
});

app.use("/api", uploadRoutes);

app.use((err, _req, res, _next) => {
  console.error("Error:", err.message);
  res.status(res.statusCode !== 200 ? res.statusCode : 500).json({
    message: err.message || "Server Error",
  });
});

app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
