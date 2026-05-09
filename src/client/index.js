import "./styles/style.scss";
import { initApp } from "./js/app.js";

document.addEventListener("DOMContentLoaded", initApp);

if (
  "serviceWorker" in navigator &&
  window.location.hostname !== "localhost" &&
  window.location.hostname !== "127.0.0.1"
) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("/service-worker.js")
      .then((registration) => {
        console.log("Service Worker registered:", registration);
      })
      .catch((error) => {
        console.error("Service Worker registration failed:", error);
      });
  });
}