import dotenv from "dotenv";

dotenv.config();

const weatherbitBaseUrl = "https://api.weatherbit.io/v2.0/forecast/daily";

export async function fetchForecastFromWeatherbit({ lat, lng, departureDate }) {

    const weatherbitApiKey = process.env.WEATHERBIT_API_KEY;

    if (!weatherbitApiKey) {
        throw new Error("WEATHERBIT_API_KEY is not set in environment");
    }

    const weatherbitQuery = `?lat=${lat}&lon=${lng}&key=${weatherbitApiKey}&days=16`;

    const weatherbitUrl = weatherbitBaseUrl + weatherbitQuery;

    console.log("Weatherbit URL:", weatherbitUrl);

    const weatherResponse = await fetch(weatherbitUrl);

    if (!weatherResponse.ok) {
        throw new Error(`Weatherbit request failed with status ${weatherResponse.status}`);
    }

    const weatherData = await weatherResponse.json();
    console.log("Weatherbit DATA:", weatherData);

    if (!Array.isArray(weatherData.data) || weatherData.data.length === 0) {
        throw new Error("No weather data available");
    }

    const msPerDay = 1000 * 60 * 60 * 24;

    const departure = new Date(departureDate);
    const firstForecastDate = new Date(weatherData.data[0].valid_date);

    const depTime = departure.setHours(0, 0, 0, 0);
    const firstTime = firstForecastDate.setHours(0, 0, 0, 0);

    let diffDays = Math.round((depTime - firstTime) / msPerDay);

    console.log("Departure date:", departureDate);
    console.log("First forecast date:", weatherData.data[0].valid_date);
    console.log("Raw diffDays:", diffDays);

    if (diffDays < 0) diffDays = 0;
    if (diffDays > weatherData.data.length - 1) {
        diffDays = weatherData.data.length - 1;
    }

    console.log("Clamped diffDays (index to use):", diffDays);

    const forecastDay = weatherData.data[diffDays];
    console.log("Weatherbit chosen day:", forecastDay);

    if (!forecastDay) {
        throw new Error("No forecast day selected");
    }

    return {
        date: forecastDay.valid_date,
        description: forecastDay.weather?.description,
        temp: forecastDay.temp,
        minTemp: forecastDay.min_temp,
        maxTemp: forecastDay.max_temp,
    };
}