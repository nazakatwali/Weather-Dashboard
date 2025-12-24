import React from "react";

const formatLocalTime = (timezoneOffsetSeconds) => {
  try {
    const utc = Date.now();
    const localMillis = utc + timezoneOffsetSeconds * 1000;
    const date = new Date(localMillis);
    return date.toLocaleString(undefined, {
      hour: "2-digit",
      minute: "2-digit",
      weekday: "short",
    });
  } catch {
    return "";
  }
};

const formatHour = (timestampMs) => {
  const date = new Date(timestampMs);
  return date.toLocaleTimeString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
  });
};

const WeatherCard = ({ weather }) => {
  if (!weather) return null;

  const {
    city,
    country,
    temperature,
    feelsLike,
    humidity,
    pressure,
    wind,
    clouds,
    condition,
    description,
    icon,
    timezoneOffset,
    hourly = [],
  } = weather;

  return (
    <div className="weather-card">
      <div className="weather-card-inner">
        <header className="weather-header">
          <div>
            <h2 className="location">
              {city}, <span>{country}</span>
            </h2>
            <p className="timestamp">
              {timezoneOffset != null && formatLocalTime(timezoneOffset)}
            </p>
            <p className="desc">
              {condition} · <span>{description}</span>
            </p>
          </div>
          <div className="weather-icon-wrap">
            {icon && (
              <img
                className="weather-icon"
                src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
                alt={description}
              />
            )}
          </div>
        </header>

        <section className="weather-main">
          <div className="temp-main">
            <h1 className="temp-value">{temperature}°C</h1>
            <p className="temp-feels">
              Feels like <span>{feelsLike}°C</span>
            </p>
          </div>
          <div className="temp-secondary">
            <div className="metric-chip chip-theme-a">
              <span className="metric-icon">💨</span>
              <div className="metric-text">
                <p className="metric-label">Wind</p>
                <p className="metric-value">{wind} m/s</p>
              </div>
            </div>
            <div className="metric-chip chip-theme-b">
              <span className="metric-icon">☁️</span>
              <div className="metric-text">
                <p className="metric-label">Clouds</p>
                <p className="metric-value">
                  {clouds != null ? `${clouds}%` : "—"}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="metrics-grid">
          <div className="metric-card theme-a">
            <div className="metric-card-header">
              <span className="metric-card-icon">💧</span>
              <span className="metric-card-label">Humidity</span>
            </div>
            <p className="metric-card-value">{humidity}%</p>
          </div>

          <div className="metric-card theme-b">
            <div className="metric-card-header">
              <span className="metric-card-icon">📊</span>
              <span className="metric-card-label">Pressure</span>
            </div>
            <p className="metric-card-value">{pressure} hPa</p>
          </div>

          <div className="metric-card theme-b">
            <div className="metric-card-header">
              <span className="metric-card-icon">🌡️</span>
              <span className="metric-card-label">Temp</span>
            </div>
            <p className="metric-card-value">{temperature}°C</p>
          </div>

          <div className="metric-card theme-a">
            <div className="metric-card-header">
              <span className="metric-card-icon">🤗</span>
              <span className="metric-card-label">Feels Like</span>
            </div>
            <p className="metric-card-value">{feelsLike}°C</p>
          </div>
        </section>

        {hourly.length > 0 && (
          <section className="forecast-section">
            <div className="forecast-header">
              <h3>Next 24 hours</h3>
              <span className="forecast-sub">3‑hour steps</span>
            </div>
            <div className="forecast-scroll">
              {hourly.map((h) => (
                <div className="hour-card" key={h.time}>
                  <p className="hour-time">{formatHour(h.time)}</p>
                  {h.icon && (
                    <img
                      className="hour-icon"
                      src={`https://openweathermap.org/img/wn/${h.icon}.png`}
                      alt={h.description}
                    />
                  )}
                  <p className="hour-temp">{h.temp}°C</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default WeatherCard;
