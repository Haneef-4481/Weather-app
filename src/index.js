import './styles.css';

const apiKey = "93FE2FMQ3FBGKCWAJCCBS7MZ9";
const searchBox = document.querySelector("#city-search");
const cityName = document.querySelector("#city-name");
const weatherIcon = document.querySelector("#icon");
const conditions = document.querySelector("#conditions");
const temperature = document.querySelector("#curr-temp");
const toggleUnit = document.querySelector("#toggle-unit");
const humidity = document.querySelector("#humidity");
const windSpeed = document.querySelector("#windspeed");
const pressure = document.querySelector("#pressure");
const description = document.querySelector("#description");
const message = document.querySelector("#message");
const searchButton = document.querySelector("#search-button");

searchBox.addEventListener("search", () => {if(searchBox.value)updateDisplay(searchBox.value)});
searchButton.addEventListener("click", () => {if(searchBox.value)updateDisplay(searchBox.value)});

toggleUnit.addEventListener("click", switchTemperatureUnits);

async function getWeatherByAddress(address){
    try {
        const response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${address}?key=${apiKey}`);
        if (!response.ok){
            displayErrorMessage(response);
            return null;
        }
        const data = await response.json();
        return data;
    } catch (error) {
        message.textContent = "please make sure you are connected to a stable network";
        return null;
    }
}

function fetchData(jsonObject){
    const now = jsonObject.days[0];
    return {
        visibility: now.visibility,
        temp: now.temp,
        pressure: now.pressure,
        humidity: now.humidity,
        windspeed: now.windspeed,
        conditions: now.conditions,
        description: now.description,
        icon: now.icon,}
}

function updateDisplay(address){
    const dataPromise = getWeatherByAddress(address);
    dataPromise.then((data) => {
    if (!data) return;
    const displayData = fetchData(data);
    message.textContent = "";
    cityName.textContent = address
  .trim()
  .split(/\s+/)
  .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
  .join(" ");
    conditions.textContent = displayData.conditions;
    temperature.textContent = (displayData.temp).toFixed(0) + "°F";
    humidity.textContent = `Humidity: ${displayData.humidity}%`;
    windSpeed.textContent = `Windspeed: ${displayData.windspeed}mph`;
    pressure.textContent = `Pressure: ${displayData.pressure}mb`;
    description.textContent = displayData.description;
    weatherIcon.src =`https://cdn.jsdelivr.net/gh/visualcrossing/WeatherIcons@main/SVG/1st%20Set%20-%20Color/${displayData.icon}.svg`;
    weatherIcon.alt = displayData.conditions;

    temperature.dataset.unit = "f";
    temperature.dataset.f = (displayData.temp).toFixed(0);
    temperature.dataset.c = ((displayData.temp-32)*5/9).toFixed(0);
    toggleUnit.textContent = "°C";
    });
}

function displayErrorMessage(response){
    if (response.status === 400){
        message.textContent = "please enter a valid city"
    }
}

function switchTemperatureUnits() {
    if (temperature.dataset.unit === "f"){
        temperature.textContent = temperature.dataset.c + "°C";
        temperature.dataset.unit = "c"
        toggleUnit.textContent = "°F";
    } else {
        temperature.textContent = temperature.dataset.f + "°F";
        temperature.dataset.unit = "f"
        toggleUnit.textContent = "°C";
    }
    }

updateDisplay("Bangalore");