import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8081;

// middlewares
app.use(cors());
app.use(express.json());

//simple logger
app.use((req, res, next) => {
    console.log(req.method, req.url);
    next();
})

// health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ ok: true });
});

app.post("/api/trip", (req, res) => {
  console.log("BODY:", req.body);

  const destination = req.body.destination;
  const departureDate = req.body.departureDate;

  res.json({ destination, departureDate });
});

// start server
app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});
