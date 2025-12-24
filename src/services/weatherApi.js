export const fetchWeatherByCity = async (cityName) => {
  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
  if (!API_KEY) {
    return { success: false, error: "API key is missing in .env file." };
  }

  const CURRENT_URL = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
    cityName
  )}&units=metric&appid=${API_KEY}`;

  // Use 5-day / 3-hour forecast API to approximate next 24 hours
  const FORECAST_URL = `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(
    cityName
  )}&units=metric&appid=${API_KEY}`;

  try {
    // Fetch current weather and forecast in parallel
    const [currentRes, forecastRes] = await Promise.all([
      fetch(CURRENT_URL),
      fetch(FORECAST_URL),
    ]);

    if (currentRes.status === 404)
      return { success: false, error: "City not found. Try again." };

    if (currentRes.status === 429 || forecastRes.status === 429)
      return { success: false, error: "API limit exceeded. Try later." };

    if (!currentRes.ok)
      return {
        success: false,
        error: `Failed to fetch weather data. Status: ${currentRes.status}`,
      };

    if (!forecastRes.ok) {
      // Still allow app to work with just current conditions
      console.warn("Forecast request failed", forecastRes.status);
    }

    const current = await currentRes.json();
    const forecastJson = forecastRes.ok ? await forecastRes.json() : null;

    // Build a compact 24-hour (approx) forecast list from 3-hourly data
    const hourly =
      forecastJson && Array.isArray(forecastJson.list)
        ? forecastJson.list.slice(0, 8).map((item) => ({
            time: item.dt * 1000, // ms timestamp
            temp: Math.round(item.main.temp),
            icon: item.weather?.[0]?.icon,
            description: item.weather?.[0]?.description,
          }))
        : [];

    return {
      success: true,
      data: {
        city: current.name,
        country: current.sys.country,
        temperature: Math.round(current.main.temp),
        feelsLike: Math.round(current.main.feels_like),
        humidity: current.main.humidity,
        pressure: current.main.pressure,
        wind: current.wind.speed,
        clouds: current.clouds?.all ?? null,
        condition: current.weather[0].main,
        description: current.weather[0].description,
        icon: current.weather[0].icon,
        timezoneOffset: current.timezone, // seconds
        hourly,
      },
    };
  } catch (err) {
    return {
      success: false,
      error: "Network error. Check your internet connection.",
    };
  }
};
