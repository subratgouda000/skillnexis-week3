// ---------- Weather App ----------
// Skill focus: Fetch API, JSON parsing, DOM updates

// STEP 1: Get your own free API key at https://openweathermap.org/api
// (Sign up -> API keys tab -> copy the default key)
// STEP 2: Paste it below between the quotes.
const API_KEY = "26724e6e5da3d0d60f67ec5699b4091c";

const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const statusMsg = document.getElementById('statusMsg');
const weatherCard = document.getElementById('weatherCard');

const cityName = document.getElementById('cityName');
const cityCountry = document.getElementById('cityCountry');
const weatherIcon = document.getElementById('weatherIcon');
const condition = document.getElementById('condition');
const temp = document.getElementById('temp');
const feelsLike = document.getElementById('feelsLike');
const humidity = document.getElementById('humidity');
const wind = document.getElementById('wind');

async function getWeather(city) {
  if (!city.trim()) {
    setStatus('Please enter a city name.', true);
    return;
  }

  if (API_KEY === "YOUR_OPENWEATHERMAP_API_KEY_HERE") {
    setStatus('Add your OpenWeatherMap API key in script.js first (see the comment at the top of the file).', true);
    return;
  }

  setStatus('Loading...', false);
  weatherCard.classList.add('hidden');
  searchBtn.disabled = true;

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('City not found. Check the spelling and try again.');
      }
      throw new Error('Something went wrong fetching the weather.');
    }

    // Parse the JSON response
    const data = await response.json();
    renderWeather(data);
    setStatus('', false);
  } catch (err) {
    setStatus(err.message, true);
  } finally {
    searchBtn.disabled = false;
  }
}

function renderWeather(data) {
  cityName.textContent = data.name;
  cityCountry.textContent = data.sys.country;

  const iconCode = data.weather[0].icon;
  weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  weatherIcon.alt = data.weather[0].description;

  condition.textContent = data.weather[0].description;
  temp.textContent = `${Math.round(data.main.temp)}°C`;
  feelsLike.textContent = `${Math.round(data.main.feels_like)}°C`;
  humidity.textContent = `${data.main.humidity}%`;
  wind.textContent = `${data.wind.speed} m/s`;

  weatherCard.classList.remove('hidden');
}

function setStatus(message, isError) {
  statusMsg.textContent = message;
  statusMsg.classList.toggle('error', isError);
}

searchBtn.addEventListener('click', () => getWeather(cityInput.value));

cityInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') getWeather(cityInput.value);
});
