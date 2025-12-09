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
        })
        .catch((err) => {
            console.error("Error calling /api/trip from form:", err);
        });
    });
}

document.addEventListener("DOMContentLoaded", initApp);
