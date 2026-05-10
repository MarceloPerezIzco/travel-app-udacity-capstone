# Travel App - Udacity Front-End Web Developer Capstone

This project is a travel planning web application built for the Udacity Front-End Web Developer Nanodegree Capstone project.

The app allows users to enter a destination and a departure date, then returns a trip summary including location details, a weather forecast, a destination image, and a countdown to the trip.

## Features

- Search for a travel destination.
- Select a departure date.
- Retrieve location data using the GeoNames API.
- Retrieve weather forecast data using the Weatherbit API.
- Retrieve a destination image using the Pixabay API.
- Display the number of days until the trip.
- Save the latest trip using Local Storage.
- Clear the saved trip from the interface and Local Storage.
- Production build with Webpack.
- Service worker support using Workbox.
- Unit tests with Jest.

## APIs Used

This project uses the following external APIs:

- [GeoNames](https://www.geonames.org/) - used to retrieve location data such as city, country, latitude, and longitude.
- [Weatherbit](https://www.weatherbit.io/) - used to retrieve weather forecast data based on latitude and longitude.
- [Pixabay](https://pixabay.com/api/docs/) - used to retrieve a destination image.

API keys are stored in a local `.env` file and are not committed to the repository.

## Project Structure

```txt
travel-app-udacity-capstone/
├── package.json
├── README.md
├── webpack.dev.js
├── webpack.prod.js
├── src/
│   ├── client/
│   │   ├── index.js
│   │   ├── js/
│   │   │   └── app.js
│   │   ├── styles/
│   │   │   └── style.scss
│   │   └── views/
│   │       └── index.html
│   └── server/
│       ├── server.js
│       ├── services/
│       │   ├── geonamesService.js
│       │   ├── pixabayService.js
│       │   └── weatherbitService.js
│       └── utils/
│           └── dateHelpers.js
```

## Installation

Clone the project and install the dependencies:

```bash
npm install
```

## Environment Variables

Create a `.env` file in the root of the project and add the following variables:

```env
GEONAMES_USERNAME=your_geonames_username
WEATHERBIT_API_KEY=your_weatherbit_api_key
PIXABAY_API_KEY=your_pixabay_api_key
```

The `.env` file should not be committed to Git.

## Development

To run the project in development mode, start the Express server:

```bash
npm start
```

Then, in a second terminal window, start the Webpack development server:

```bash
npm run dev
```

Open the app at:

```txt
http://localhost:8080/
```

The Webpack development server is used for front-end development and live reload.

## Production Build

To create a production build, run:

```bash
npm run build
```

Then start the Express server:

```bash
npm start
```

Open the production version at:

```txt
http://localhost:8081/
```

In production mode, Express serves the files generated in the `dist` folder.

## Testing

To run the Jest test suite:

```bash
npm test
```

The project includes tests for:

- Express server health endpoint.
- Client-side countdown message logic.
- Date helper utility logic.

## Local Storage Feature

The app saves the latest successful trip search in Local Storage. When the user reloads or reopens the app, the saved trip summary is displayed automatically.

A **Clear saved trip** button is included so users can remove the saved trip from both the interface and Local Storage.

This feature was added as one of the project enhancements from the Udacity rubric.

## Service Worker

The production build includes a service worker generated with Workbox.

The service worker is only registered outside of `localhost` and `127.0.0.1` to avoid cache issues during local development.

## Available Scripts

### `npm start`

Starts the Express server on port `8081`.

### `npm run dev`

Starts the Webpack development server on port `8080`.

### `npm run build`

Creates a production build in the `dist` folder.

### `npm test`

Runs the Jest test suite.

## Notes

- The Weatherbit free plan may return a limited number of forecast days.
- If the selected departure date is outside the available forecast range, the app displays the closest available forecast date.
- API keys must be created separately by the user and added to the `.env` file.