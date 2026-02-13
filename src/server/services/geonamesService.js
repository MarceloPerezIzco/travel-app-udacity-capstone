import dotenv from "dotenv";

dotenv.config();

const geonamesBaseUrl = "http://api.geonames.org/searchJSON";

export async function fetchLocationFromGeonames(destination) {
    const geonamesUsername = process.env.GEONAMES_USERNAME;

    if (!geonamesUsername) {
        throw new Error("GEONAMES_USERNAME is not set in environment");
    }

    const geonamesQueryURL = `?q=${encodeURIComponent(destination)}&maxRows=1&username=${geonamesUsername}`;
    const geonamesUrl = geonamesBaseUrl + geonamesQueryURL;

    console.log("GeoNames URL;", geonamesUrl);

    const geoResponse = await fetch(geonamesUrl);

    if (!geoResponse.ok) {
        throw new Error(`GeoNames request failed with status ${geoResponse.status}`);
    }

    const geoData = await geoResponse.json();

    console.log("GeoNames DATA:", geoData);

    const firstResult = geoData.geonames && geoData.geonames[0];

    if (!firstResult) {
        throw new Error("No location found for destination");
    }

    const city = firstResult.name || firstResult.toponymName || destination;
    const country = firstResult.countryName;
    const lat = firstResult.lat;
    const lng = firstResult.lng;

    return {
        city,
        country,
        lat,
        lng,
    };

}