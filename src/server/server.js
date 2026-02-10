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

app.post("/api/trip", async (req, res) => {
  console.log("BODY:", req.body);

  const destination = req.body.destination;
  const departureDate = req.body.departureDate;

  const geonamesUsername = process.env.GEONAMES_USERNAME;

  const baseURL = "http://api.geonames.org/searchJSON";
  const queryURL = `?q=${encodeURIComponent(destination)}&maxRows=1&username=${geonamesUsername}`;
  const geonamesUrl = baseURL + queryURL;

  console.log("GeoNames URL;", geonamesUrl);

  try {
    const geoResponse = await fetch(geonamesUrl);
    const geoData = await geoResponse.json();

    console.log("GeoNames DATA:", geoData);

    const firstResult = geoData.geonames && geoData.geonames[0];

    if(!firstResult) {
        return res.status(404).json({error: "No location found for destination"});
    }

    const city = firstResult.name || firstResult.toponymName || destination;
    const country = firstResult.countryName;
    const lat = firstResult.lat;
    const lng = firstResult.lng;

    const weatherbitApiKey = process.env.WEATHERBIT_API_KEY;
    const weathetbitBaseUrl = "https://api.weatherbit.io/v2.0/forecast/daily";
    const weatherbitQuery = `?lat=${lat}&lon=${lng}&key=${weatherbitApiKey}&days=1`;
    const weatherbitUrl = weathetbitBaseUrl + weatherbitQuery;

    console.log("Weatherbit URL:", weatherbitUrl);

    const weatherResponse = await fetch(weatherbitUrl);
    const weatherData = await weatherResponse.json();

    console.log("Weatherbit DATA:", weatherData);

    const firstDay = weatherData.data && weatherData.data[0];
    console.log("Weatherbit first day:", firstDay);
    console.log("Weatherbit first day weather:", firstDay && firstDay.weather);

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

    if (!firstDay) {
      return res.status(500).json({ error: "No weather data available" });
    }

    const weather = {
      date: firstDay.valid_date,
      temp: firstDay.temp,
      minTemp: firstDay.min_temp,
      maxTemp: firstDay.max_temp,
      description: firstDay.weather?.description,
      icon: firstDay.weather?.icon,
    };
    
    res.json({
      destination,
      departureDate,
      location: {
        city,
        country,
        lat,
        lng,
      },
      weather,
      image,
    });
  } catch (error) {
    console.error("Error calling GeoNames:", error);
    res.status(500).json({error: "Failed to fetch location data"});
  }
  

});

// start server
app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});
