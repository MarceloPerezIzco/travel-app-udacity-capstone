import dotenv from "dotenv";

dotenv.config();

const pixabayBaseURL = "https://pixabay.com/api/";

export async function fetchImageFromPixabay({ city, country }) {
    const pixabayApiKey = process.env.PIXABAY_API_KEY;

    if (!pixabayApiKey) {
        throw new Error("PIXABAY_API_KEY is not set in environment");
    }

    const pixabayQuery = `?key=${pixabayApiKey}&q=${encodeURIComponent(
        `${city} ${country}`
    )}&image_type=photo&category=places&orientation=horizontal`;
    const pixabayUrl = pixabayBaseURL + pixabayQuery;

    console.log("Pixabay URL:", pixabayUrl);

    const pixabayResponse = await fetch(pixabayUrl);

    if (!pixabayResponse.ok) {
        throw new Error(`Pixabay request failed with status ${pixabayResponse.status}`);
    }

    const pixabayData = await pixabayResponse.json();
    console.log("Pixabay DATA:", pixabayData);

    const firstImage = pixabayData.hits && pixabayData.hits[0];

    if (!firstImage) {
        console.log(
            "Pixabay: no image found for query:",
            `${city} ${country}`
        );
        return null;
    }

    return {
        url: firstImage.webformatURL,
        alt: firstImage.tags,
        photographer: firstImage.user,
        sourcePage: firstImage.pageURL,
    };


}
