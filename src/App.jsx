import React, { useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import Loader from "./components/Loader";
import ErrorMessage from "./components/ErrorMessage";
import { fetchWeatherByCity } from "./services/weatherApi";
import "./App.css";

const App = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (city) => {
    if (!city) {
      setError("Please enter a city name.");
      setWeatherData(null);
      return;
    }

    setLoading(true);
    setError("");
    setWeatherData(null);

    const result = await fetchWeatherByCity(city);

    if (result.success) {
      setWeatherData(result.data);
    } else {
      setError(result.error);
    }

    setLoading(false);
  };

  return (
    <div className="app-shell">
      <div className="app-container">
        <h1 className="app-title">Weather Dashboard</h1>
        <SearchBar onSearch={handleSearch} />
        {loading && <Loader />}
        {error && <ErrorMessage message={error} />}
        {weatherData && <WeatherCard weather={weatherData} />}
      </div>
    </div>
  );
};

export default App;
