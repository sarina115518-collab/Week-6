//sarina_Thapa_115518
const API_KEY = "c923627c1ca94045a784056399164f47";
// Coordinates of available cities
const cityCoordinates = {
  Kathmandu: {
    lat: 27.7172,
    lon: 85.3240,
  },
  London: {
    lat: 51.5072,
    lon: -0.1276,
  },
  "New York": {
    lat: 40.7128,
    lon: -74.0060,
  },
  Tokyo: {
    lat: 35.6762,
    lon: 139.6503,
  },
  Paris: {
    lat: 48.8566,
    lon: 2.3522,
  },
  Sydney: {
    lat: -33.8688,
    lon: 151.2093,
  },
};

export const getWeather = async (city) => {
  if (!API_KEY || API_KEY === "YOUR_API_KEY") {
    throw new Error("Weather API key is missing.");
  }

  // Get latitude and longitude of selected city
  const coordinates = cityCoordinates[city];

  if (!coordinates) {
    throw new Error("City coordinates not found.");
  }

  const { lat, lon } = coordinates;

  // Send latitude and longitude to OpenWeatherMap API
  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Unable to fetch weather data.");
  }

  const data = await response.json();

  return {
  city: city,
  country: data.sys.country,
  latitude: lat,
  longitude: lon,
  temperature: data.main.temp,
  humidity: data.main.humidity,
  condition: data.weather[0].description,
  icon: data.weather[0].icon,
  wind: data.wind.speed,
}};