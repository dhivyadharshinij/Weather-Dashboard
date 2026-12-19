# WeatherNow – Real-Time Weather Dashboard

A responsive weather dashboard built with HTML, CSS and vanilla JavaScript. It retrieves live weather information from public REST APIs and displays current conditions and the next six hourly temperatures.

## Features
- Search for a city by name.
- Fetch city coordinates using the Open-Meteo Geocoding API.
- Fetch current weather and hourly forecast using the Open-Meteo Forecast API.
- Uses modern `fetch()`, `async/await`, and JSON parsing.
- Displays temperature, weather condition, humidity, wind speed, feels-like temperature and cloud cover.
- Shows the next six hourly temperature readings.
- Handles unknown cities, unsuccessful HTTP responses and network errors.
- Responsive layout for desktop, tablet and mobile.
- No API key or installation required.

## How to run
1. Extract the ZIP file.
2. Open the `weather_dashboard_project` folder in VS Code.
3. Open `index.html` using the **Live Server** extension, or double-click `index.html` to open it in a browser.
4. Make sure the device has an internet connection because weather data is retrieved from public APIs.
5. Search for a city such as Chennai, London, Tokyo or New York.

## APIs used
- Geocoding: `https://geocoding-api.open-meteo.com/v1/search`
- Weather forecast: `https://api.open-meteo.com/v1/forecast`

Both APIs are provided by Open-Meteo and do not require an API key for this demo.

## Project structure
```text
weather_dashboard_project/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── app.js
└── README.md
```

## Concepts demonstrated
- **REST API:** Requests data from public web services over HTTP.
- **Fetch API:** Sends requests and receives JSON responses.
- **Async/await:** Handles asynchronous network operations without blocking the page.
- **Error handling:** Uses `try/catch/finally` and checks `response.ok`.
- **JSON:** Reads nested response properties and renders them dynamically in the page.

## Expected outcome
A live dashboard that displays accurate weather information for the city entered by the user, including temperature, humidity, wind speed, cloud cover and a short hourly forecast.
