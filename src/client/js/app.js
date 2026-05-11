export function getCountdownText(daysUntilTrip) {
    if (typeof daysUntilTrip !== "number") {
        return "Trip date not available";
    }

    if (daysUntilTrip > 0) {
        return `Your trip is in ${daysUntilTrip} day${daysUntilTrip === 1 ? "" : "s"}.`;
    }

    if (daysUntilTrip === 0) {
        return "Your trip is today!";
    }

    return `This trip date was ${Math.abs(daysUntilTrip)} day${Math.abs(daysUntilTrip) === 1 ? "" : "s"
        } ago.`;
}

export function renderTripResult(data) {
    const resultSection = document.querySelector("#trip-result");

    if (!resultSection) return;

    const location = data.location || {};
    const weather = data.weather || {};
    const image = data.image || null;
    const daysUntilTrip = data.daysUntilTrip;
    const countdownText = getCountdownText(daysUntilTrip);

    const isSameDate =
        weather &&
        weather.date &&
        data.departureDate &&
        weather.date === data.departureDate;

    let imageHtml = "";

    if (image && image.url) {
        imageHtml = `
      <div class="results-image__card">
        <h3 class="results__subtitle">Destination image</h3>
        <figure>
          <img src="${image.url}" alt="${image.alt || "Trip destination"}" />
          ${image.photographer
                ? `<figcaption>Photo by ${image.photographer} (Pixabay)</figcaption>`
                : ""
            }
        </figure>
      </div>
    `;
    }

    resultSection.innerHTML = `
    <div class="results-header__card">
      <div class="results-header__intro">
        <h2 id="results-title" class="results__title">Trip summary</h2>
        <p class="results__text">
          Your destination details, forecast, and image preview.
        </p>
      </div>
      <button type="button" class="results__clear-button" id="clear-trip-button">Clear saved trip</button>
    </div>

    <div class="results-location__card">
      <h3 class="results__subtitle">Location details</h3>
      <p class="results__text"><strong>City:</strong> ${location.city ?? "N/A"}</p>
      <p class="results__text"><strong>Country:</strong> ${location.country ?? "N/A"}</p>
      <p class="results__text"><strong>Latitude:</strong> ${location.lat ?? "N/A"}</p>
      <p class="results__text"><strong>Longitude:</strong> ${location.lng ?? "N/A"}</p>
    </div>

    <div class="results-destination__card">
      <h3 class="results__subtitle">Departure</h3>
      <p class="results__text"><strong>Departure date:</strong> ${data.departureDate}</p>
      <p class="results__text"><strong>Countdown:</strong> ${countdownText}</p>
    </div>

    <div class="results-forecast__card">
      <h3 class="results__subtitle">Weather forecast</h3>
      <p class="results__text">
        <strong>Date:</strong>
        ${weather.date ?? "N/A"}
        ${!weather.date || isSameDate
            ? ""
            : " (closest available forecast date to your departure)"
        }
      </p>
      <p class="results__text">
        <strong>Description:</strong> ${weather.description ?? "N/A"}
      </p>
      <p class="results__text">
        <strong>Temperature:</strong>
        ${weather.temp != null ? weather.temp + " °C" : "N/A"}
      </p>
      <p class="results__text">
        <strong>Min / Max:</strong>
        ${weather.minTemp != null && weather.maxTemp != null
            ? weather.minTemp + " °C / " + weather.maxTemp + " °C"
            : "N/A"
        }
      </p>
    </div>

    ${imageHtml}
  `;

    const clearButton = document.querySelector("#clear-trip-button");

    if (clearButton) {
        clearButton.addEventListener("click", clearSavedTrip);
    }

}

export function clearSavedTrip() {
    localStorage.removeItem("travelAppLastTrip");

    const resultSection = document.querySelector("#trip-result");

    if (!resultSection) return;

    resultSection.innerHTML = "";
}

export function initApp() {

    //form handling
    const form = document.querySelector("#trip-form");
    if (!form) {
        return;
    }

    const savedTrip = localStorage.getItem("travelAppLastTrip");
    if (savedTrip) {
        try {
            const parsedTrip = JSON.parse(savedTrip);
            renderTripResult(parsedTrip);
        } catch (error) {
            console.error("Failed to parse saved trip:", error);
            localStorage.removeItem("travelAppLastTrip");
        }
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
                localStorage.setItem("travelAppLastTrip", JSON.stringify(data));
                renderTripResult(data);
            })
            .catch((err) => {
                console.error("Error calling /api/trip from form:", err);

                const resultSection = document.querySelector("#trip-result");

                if (resultSection) {
                    resultSection.innerHTML = `
                <div class="results-header__card error">
                    <div class="results-header__intro">
                        <h2 id="results-title" class="results__title">Something went wrong</h2>
                        <p class="results__text">
                        We could not build your trip summary. Please check the destination and try again.
                        </p>
                    </div>
                </div>
                `;
                }
            });
    });
}