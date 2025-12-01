import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8081;

// middlewares
app.use(cors());
app.use(express.json());

// health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ ok: true });
});

// start server
app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});
