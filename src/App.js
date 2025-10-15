import React, { useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = "b068c4ff01ea70afe51b0f9f8426bb0c"; 

  const fetchWeather = async () => {
    if (!city) return;
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      const data = await response.json();

      if (data.cod === "404") {
        setError("City not found");
        setWeather(null);
      } else {
        setWeather(data);
        setError("");
      }
    } catch (err) {
      setError("Failed to fetch weather");
      setWeather(null);
    }
  };

   const getWeatherEmoji = (weather) => {
    const main = weather?.weather?.[0]?.main;

    switch (main) {
      case "Clear":
        return "☀️";   
      case "Clouds":
        return "🌤️";  
      case "Rain":
        return "🌧️";  
      case "Drizzle":
        return "🌦️";  
      case "Thunderstorm":
        return "⛈️";  
      case "Snow":
        return "❄️";  
      case "Mist":
      case "Fog":
      case "Haze":
        return "🌫️";  
      default:
        return "🌡️";  
    }
  };

  return (
    
    <div className="app">
      <h1>  🌤️ Weather App</h1>

      <div className="search">
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={fetchWeather}>Search</button>
      </div>

      {error && <p className="error">{error}</p>}

      {weather && (
        <div className="weather-box">
          <h2>
            {weather?.name ?? "--"}
            {weather?.sys?.country ? `, ${weather.sys.country}` : ""}
          </h2>

          <p>Temperature: {weather?.main?.temp ? Math.round(weather.main.temp) : "--"}°C</p>
          <p>Description: {weather?.weather?.[0]?.description ?? "--"}</p>
          <p>Humidity: {weather?.main?.humidity ?? "--"}%</p>
          <p>Wind: {weather?.wind?.speed ?? "--"} m/s</p>
        </div>
      )}
    </div>
  );
}

export default App;
