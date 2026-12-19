const API = {
  geocoding: "https://geocoding-api.open-meteo.com/v1/search",
  forecast: "https://api.open-meteo.com/v1/forecast"
};

const elements = {
  form: document.querySelector("#search-form"),
  input: document.querySelector("#city-input"),
  button: document.querySelector("#search-button"),
  status: document.querySelector("#status"),
  content: document.querySelector("#weather-content"),
  location: document.querySelector("#location-name"),
  updated: document.querySelector("#updated-time"),
  symbol: document.querySelector("#weather-symbol"),
  temperature: document.querySelector("#temperature"),
  condition: document.querySelector("#condition"),
  feels: document.querySelector("#feels-like"),
  humidity: document.querySelector("#humidity"),
  wind: document.querySelector("#wind"),
  feelsCard: document.querySelector("#feels-card"),
  cloud: document.querySelector("#cloud"),
  hourly: document.querySelector("#hourly-forecast")
};

const weatherDescriptions = {
  0: ["Clear sky", "☀️"], 1: ["Mainly clear", "🌤️"], 2: ["Partly cloudy", "⛅"],
  3: ["Overcast", "☁️"], 45: ["Foggy", "🌫️"], 48: ["Rime fog", "🌫️"],
  51: ["Light drizzle", "🌦️"], 53: ["Drizzle", "🌦️"], 55: ["Heavy drizzle", "🌧️"],
  56: ["Freezing drizzle", "🌧️"], 57: ["Heavy freezing drizzle", "🌧️"],
  61: ["Light rain", "🌦️"], 63: ["Moderate rain", "🌧️"], 65: ["Heavy rain", "🌧️"],
  66: ["Freezing rain", "🌧️"], 67: ["Heavy freezing rain", "🌧️"],
  71: ["Light snow", "🌨️"], 73: ["Snow", "🌨️"], 75: ["Heavy snow", "❄️"],
  77: ["Snow grains", "🌨️"], 80: ["Rain showers", "🌦️"], 81: ["Rain showers", "🌧️"],
  82: ["Heavy rain showers", "⛈️"], 85: ["Snow showers", "🌨️"], 86: ["Heavy snow showers", "❄️"],
  95: ["Thunderstorm", "⛈️"], 96: ["Thunderstorm with hail", "⛈️"], 99: ["Severe thunderstorm", "⛈️"]
};

function describeWeather(code) {
  return weatherDescriptions[code] || ["Weather conditions", "🌤️"];
}

function showStatus(message, isError = false) {
  elements.status.textContent = message;
  elements.status.classList.toggle("error", isError);
}

async function fetchJson(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Request failed (${response.status}). Please try again.`);
  }
  return response.json();
}

async function getCoordinates(city) {
  const url = new URL(API.geocoding);
  url.search = new URLSearchParams({ name: city, count: "1", language: "en", format: "json" });
  const data = await fetchJson(url);
  if (!data.results || data.results.length === 0) {
    throw new Error(`We couldn't find "${city}". Check the spelling and try another city.`);
  }
  return data.results[0];
}

async function getWeather(latitude, longitude) {
  const url = new URL(API.forecast);
  url.search = new URLSearchParams({
    latitude, longitude,
    current: "temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,cloud_cover,wind_speed_10m",
    hourly: "temperature_2m,weather_code",
    forecast_days: "1",
    timezone: "auto"
  });
  return fetchJson(url);
}

function renderHourly(data) {
  const times = data.hourly.time;
  const now = new Date(data.current.time).getTime();
  let start = times.findIndex(time => new Date(time).getTime() >= now);
  if (start < 0) start = 0;
  elements.hourly.replaceChildren();

  for (let i = start; i < Math.min(start + 6, times.length); i++) {
    const item = document.createElement("article");
    item.className = "hour";
    const time = document.createElement("time");
    time.textContent = new Date(times[i]).toLocaleTimeString([], { hour: "numeric" });
    const icon = document.createElement("div");
    icon.className = "hour-icon";
    icon.textContent = describeWeather(data.hourly.weather_code[i])[1];
    const temperature = document.createElement("strong");
    temperature.textContent = `${Math.round(data.hourly.temperature_2m[i])}°`;
    item.append(time, icon, temperature);
    elements.hourly.append(item);
  }
}

function renderWeather(place, data) {
  const current = data.current;
  const [description, icon] = describeWeather(current.weather_code);
  const placeName = [place.name, place.admin1, place.country].filter(Boolean).join(", ");

  elements.location.textContent = placeName;
  elements.updated.textContent = `Updated ${new Date(current.time).toLocaleString([], { dateStyle: "medium", timeStyle: "short" })}`;
  elements.symbol.textContent = icon;
  elements.temperature.textContent = Math.round(current.temperature_2m);
  elements.condition.textContent = description;
  elements.feels.textContent = `${Math.round(current.apparent_temperature)}°C`;
  elements.humidity.textContent = `${current.relative_humidity_2m}%`;
  elements.wind.textContent = `${Math.round(current.wind_speed_10m)} km/h`;
  elements.feelsCard.textContent = `${Math.round(current.apparent_temperature)}°C`;
  elements.cloud.textContent = `${current.cloud_cover}%`;
  renderHourly(data);
  elements.content.hidden = false;
}

async function searchWeather(city) {
  elements.button.disabled = true;
  elements.button.textContent = "Loading…";
  elements.content.hidden = true;
  showStatus(`Finding weather for ${city}…`);

  try {
    const place = await getCoordinates(city.trim());
    const weather = await getWeather(place.latitude, place.longitude);
    renderWeather(place, weather);
    showStatus("");
  } catch (error) {
    showStatus(error.message || "Something went wrong. Please check your internet connection.", true);
  } finally {
    elements.button.disabled = false;
    elements.button.innerHTML = 'Search <span aria-hidden="true">→</span>';
  }
}

elements.form.addEventListener("submit", event => {
  event.preventDefault();
  const city = elements.input.value.trim();
  if (city) searchWeather(city);
});

// Show a useful default city when the dashboard first opens.
searchWeather("Chennai");
