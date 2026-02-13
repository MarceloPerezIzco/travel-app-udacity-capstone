export function initApp() {
  console.log("App initialized ✅");

  //health check
  fetch("http://localhost:8081/api/health")
    .then((res) => res.json())
    .then((data) => {
        console.log("API health response:", data);
    })
    .catch((err) => {
        console.log("Error calling API:", err);
    });

    //form handling
    const form = document.querySelector("#trip-form");
    if (!form) {
        console.log("Trip form NOT found in DOM");
        return;
    }

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        
        const destinationInput = document.querySelector("#destination");
        const departureDateInput = document.querySelector("#departure-date");

        if (!destinationInput || !departureDateInput) {
            console.error("Form inputs not found");
            return;
        }

        const destination = destinationInput.value.trim();
        const departureDate = departureDateInput.value;

        console.log("Trip form submitted:", {
            destination,
            departureDate
        });

        fetch("http://localhost:8081/api/trip", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                destination,
                departureDate,
            }),
        })
        .then((res) => res.json())
        .then((data) => {
            console.log("Trip API response:", data);

            const resultSection = document.querySelector("#trip-result");
            if (!resultSection) return;

            const location = data.location || {};
            const weather = data.weather || {};
            const image = data.image || null;
            const daysUntilTrip = data.daysUntilTrip;

            const isSameDate =
            weather &&
            weather.date &&
            data.departureDate &&
            weather.date === data.departureDate;

            let countdownText = "Trip date not available";

            if (typeof daysUntilTrip === "number") {
                if (daysUntilTrip > 0) {
                    countdownText = `Your trip is in ${daysUntilTrip} day${daysUntilTrip === 1 ? "" : "s"}.`;
                } else if (daysUntilTrip === 0) {
                    countdownText = "Your trip is today!";
                } else {
                    countdownText = `This trip date was ${Math.abs(daysUntilTrip)} day${
                    Math.abs(daysUntilTrip) === 1 ? "" : "s"
                    } ago.`;
                }
            }

            let imageHtml = "";

            if (image && image.url) {
            imageHtml = `
                <h3>Destination image</h3>
                <figure>
                <img src="${image.url}" alt="${image.alt || "Trip destination"}" />
                ${
                    image.photographer
                    ? `<figcaption>Photo by ${image.photographer} (Pixabay)</figcaption>`
                    : ""
                }
                </figure>
            `;
            }

            resultSection.innerHTML = `
                <h2>Trip summary</h2>
                <p><strong>Destination (input):</strong> ${data.destination}</p>
                <p><strong>Departure date:</strong> ${data.departureDate}</p>
                <p><strong>Countdown:</strong> ${countdownText}</p>

                <h3>Location details</h3>
                <p><strong>City:</strong> ${location.city ?? "N/A"}</p>
                <p><strong>Country:</strong> ${location.country ?? "N/A"}</p>
                <p><strong>Latitude:</strong> ${location.lat ?? "N/A"}</p>
                <p><strong>Longitude:</strong> ${location.lng ?? "N/A"}</p>

                <h3>Weather forecast</h3>
                <p><strong>Date:</strong> 
                    ${weather.date ?? "N/A"}
                    ${
                        !weather.date || isSameDate
                        ? ""
                        : " (closest available forecast date to your departure)"
                    }
                </p>

                <p><strong>Description:</strong> ${weather.description ?? "N/A"}</p>
                <p><strong>Temperature:</strong> ${
                weather.temp != null ? weather.temp + " °C" : "N/A"
                }</p>
                <p><strong>Min / Max:</strong> ${
                weather.minTemp != null && weather.maxTemp != null
                    ? weather.minTemp + " °C / " + weather.maxTemp + " °C"
                    : "N/A"
                }</p>

                ${imageHtml}
            `;
        })
        .catch((err) => {
            console.error("Error calling /api/trip from form:", err);
        });
    });
}

document.addEventListener("DOMContentLoaded", initApp);
