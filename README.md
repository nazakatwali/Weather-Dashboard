## Weather Dashboard

This is a simple weather information dashboard built with React and Vite. It lets you search for a city and shows the current conditions plus a short hourly forecast.

### Features
- **City search**: Type a city name (for example, "Karachi") to fetch its weather.
- **Current conditions**: Temperature, “feels like”, humidity, pressure, wind speed, clouds, and a weather icon.
- **Local time**: Shows the local time for the selected city.
- **Next 24 hours**: Compact 3‑hour step forecast using OpenWeather data (when available).
- **Loading and errors**: Clear loader and friendly error messages (e.g. missing city, API limit, bad network).

### How it works
- **Search flow**: `SearchBar` sends the typed city name to the main `App` component.
- **Data fetch**: `App` uses `fetchWeatherByCity` from `src/services/weatherApi.js`, which calls the OpenWeather current and 5‑day/3‑hour forecast APIs.
- **Presentation**: On success, `WeatherCard` formats and displays the current metrics and hourly forecast; `Loader` and `ErrorMessage` handle intermediate and error states.

### Getting started
- **Install dependencies**: `npm install`
- **Add API key**: Create a `.env` file in the project root and add  
  `VITE_WEATHER_API_KEY=your_openweather_api_key_here`
- **Run locally**: `npm run dev` and open the shown URL in your browser.

### Notes
- **API source**: All weather data comes from the OpenWeather API.
- **Units**: Temperatures are shown in °C, wind speed in m/s, and pressure in hPa.
