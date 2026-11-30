# Weather API App

A clean, responsive weather lookup web application that fetches and displays real-time meteorological data for any city using the OpenWeatherMap API.

---

## Features

- Search current weather by city name
- Displays temperature (°C), humidity (%), weather condition description, and wind speed (m/s)
- Handles empty input, `404` city-not-found, `401` invalid key, and network connection errors gracefully
- Clean, minimal UI with instant loading feedback

---

## Tech Stack

- **HTML5** (`weather.html`)
- **CSS3** (`weather.css`)
- **JavaScript (ES6+ / Fetch API)** (`weather.js`)
- **OpenWeatherMap Current Weather API**

---

## Screenshots

> *Add a screenshot of the app here (e.g., `./screenshot.png`) once captured.*

---

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/Riya-17200/Weather-API.git
   cd Weather-API
   ```
2. Open `weather.html` directly in your browser (or use VS Code Live Server).
3. *(Recommended for security)* Replace any hardcoded API key in `weather.js` with your own OpenWeatherMap API key before deploying publicly.

---

## Future Improvements

- Move API key handling behind a backend proxy or serverless function
- Add 5-day weather forecast and unit toggle (°C / °F)
- Add geolocation support for automatic local weather lookup

---

## Author

**Riya** — [GitHub](https://github.com/Riya-17200)
