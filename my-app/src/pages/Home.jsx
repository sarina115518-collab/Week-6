//sarina_Thapa_115518
import { useEffect, useState } from "react";
import { getWeather } from "../Services/weather";

const cities = [
  "Kathmandu",
  "London",
  "New York",
  "Tokyo",
  "Paris",
  "Sydney",
];

function Home() {
  const [city, setCity] = useState("Kathmandu");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Get saved temperature unit from Local Storage
  const [unit, setUnit] = useState(
    () => localStorage.getItem("temperatureUnit") || "C"
  );

  // Fetch weather when city changes
  useEffect(() => {
    let isActive = true;

    const fetchWeather = async () => {
      setLoading(true);
      setError("");

      try {
        const data = await getWeather(city);

        if (isActive) {
          setWeather(data);
        }
      } catch (err) {
        if (isActive) {
          setError(err.message);
          setWeather(null);
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    fetchWeather();

    return () => {
      isActive = false;
    };
  }, [city]);

  // Change temperature unit
  const toggleUnit = () => {
    const newUnit = unit === "C" ? "F" : "C";

    setUnit(newUnit);
    localStorage.setItem("temperatureUnit", newUnit);
  };

  // Convert Celsius to Fahrenheit
  const temperature = weather
    ? unit === "C"
      ? weather.temperature
      : (weather.temperature * 9) / 5 + 32
    : null;

  return (
    <div className="home-container">

      <h1>Weather Dashboard</h1>

      <p>
        Check the current weather around the world.
      </p>

      {/* City Selection */}
      <div className="controls">

        <label htmlFor="city">Select City:</label>

        <select
          id="city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        >
          {cities.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <button onClick={toggleUnit}>
          Switch to {unit === "C" ? "Fahrenheit" : "Celsius"}
        </button>

      </div>

      {/* Loading Message */}
      {loading && <p>Loading weather information...</p>}

      {/* Error Message */}
      {error && <p className="error">{error}</p>}

      {/* Weather Information */}
      {weather && !loading && (

        <div className="weather-card">

          <h2>
            {weather.city}, {weather.country}
          </h2>

          <img
            src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
            alt={weather.condition}
          />

          <h1>
            {temperature.toFixed(1)}°{unit}
          </h1>

          <h3>{weather.condition}</h3>

          <div className="weather-details">

            <div>
              <h3>{weather.humidity}%</h3>
              <p>Humidity</p>
            </div>

            <div>
              <h3>{weather.wind} m/s</h3>
              <p>Wind Speed</p>
            </div>

            <div>
              <h3>{weather.latitude}</h3>
              <p>Latitude</p>
            </div>

            <div>
              <h3>{weather.longitude}</h3>
              <p>Longitude</p>
            </div>

          </div>

        </div>
      )}

    </div>
  );
}

export default Home;
