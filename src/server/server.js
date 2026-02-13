import express from "express";
import cors from "cors";
import { fetchLocationFromGeonames } from "./services/geonamesService.js";
import { calculateDaysUntilTrip } from "./utils/dateHelpers.js";
import { fetchForecastFromWeatherbit } from "./services/weatherbitService.js";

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

app.post("/api/trip", async (req, res) => {
    console.log("BODY:", req.body);

    const destination = req.body.destination;
    const departureDate = req.body.departureDate;

    const daysUntilTrip = calculateDaysUntilTrip(departureDate);
    console.log("Days until trip:", daysUntilTrip);

    try {

        const location = await fetchLocationFromGeonames(destination);
        const { city, country, lat, lng } = location;

        const weather = await fetchForecastFromWeatherbit({
            lat,
            lng,
            departureDate,
        });

        const pixabayApiKey = process.env.PIXABAY_API_KEY;
        const pixabayBaseURL = "https://pixabay.com/api/";
        const pixabayQuery = `?key=${pixabayApiKey}&q=${encodeURIComponent(
            `${city} ${country}`
        )}&image_type=photo&category=places&orientation=horizontal`;
        const pixabayUrl = pixabayBaseURL + pixabayQuery;

        console.log("Pixabay URL:", pixabayUrl);

        const pixabayResponse = await fetch(pixabayUrl);
        const pixabayData = await pixabayResponse.json();

        console.log("Pixabay DATA:", pixabayData);

        const firstImage = pixabayData.hits && pixabayData.hits[0];

        let image = null;

        if (firstImage) {
            image = {
                url: firstImage.webformatURL,
                alt: firstImage.tags,
                photographer: firstImage.user,
                sourcePage: firstImage.pageURL,
            };
        }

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

// start server
app.listen(PORT, () => {
    console.log(`API running on http://localhost:${PORT}`);
});
