import path from "path";
import { fileURLToPath } from "url";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { fetchLocationFromGeonames } from "./services/geonamesService.js";
import { calculateDaysUntilTrip } from "./utils/dateHelpers.js";
import { fetchForecastFromWeatherbit } from "./services/weatherbitService.js";
import { fetchImageFromPixabay } from "./services/pixabayService.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8081;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distPath = path.resolve(__dirname, "../../dist");

// middlewares
app.use(cors());
app.use(express.json());

app.use(express.static(distPath));

//simple logger
app.use((req, res, next) => {
    console.log(req.method, req.url);
    next();
})

// health check endpoint
app.get("/api/health", (req, res) => {
    res.json({ ok: true });
});

app.post("/api/trip", async (req, res) => {
    const destination = req.body.destination;
    const departureDate = req.body.departureDate;

    const daysUntilTrip = calculateDaysUntilTrip(departureDate);

    try {
        const location = await fetchLocationFromGeonames(destination);
        const { city, country, lat, lng } = location;

        const weather = await fetchForecastFromWeatherbit({
            lat,
            lng,
            departureDate,
        });

        const image = await fetchImageFromPixabay({ city, country });

        res.json({
            destination,
            departureDate,
            daysUntilTrip,
            location,
            weather,
            image,
        });
    } catch (error) {
        console.error("Error handling /api/trip:", error);
        res.status(500).json({ error: "Failed to build trip data" });
    }


});

app.get("/", (req, res) => {
  res.sendFile(path.join(distPath, "index.html"));
});

export { app };

// start server
if (process.env.NODE_ENV !== "test") {
  app.listen(PORT, () => {
    console.log(`API running on http://localhost:${PORT}`);
  });
}
