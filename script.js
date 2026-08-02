const cityInput = document.getElementById("city");
const searchBtn = document.getElementById("searchBtn");
const locationBtn = document.getElementById("locationBtn");

const cityName = document.getElementById("cityName");
const temp = document.getElementById("temp");
const weather = document.getElementById("weather");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const feels = document.getElementById("feels");

const forecastContainer = document.getElementById("forecastContainer");

// Weather code ko text me convert karega
function weatherText(code) {
    if (code === 0) return "Clear Sky";
    if ([1, 2, 3].includes(code)) return "Partly Cloudy";
    if ([45, 48].includes(code)) return "Fog";
    if ([51, 53, 55].includes(code)) return "Drizzle";
    if ([61, 63, 65].includes(code)) return "Rain";
    if ([71, 73, 75].includes(code)) return "Snow";
    if ([95, 96, 99].includes(code)) return "Thunderstorm";
    return "Unknown";
}

// Forecast
function showForecast(data) {

    forecastContainer.innerHTML = "";

    const days = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

    for(let i = 0; i < 7; i++){

        const date = new Date(data.daily.time[i]);

        forecastContainer.innerHTML += `
        <div class="box">
            <h3>${days[date.getDay()]}</h3>
            <p>${weatherText(data.daily.weather_code[i])}</p>
            <h4>${data.daily.temperature_2m_max[i]}° / ${data.daily.temperature_2m_min[i]}°</h4>
        </div>
        `;
    }
}

// Weather
async function getWeather(lat, lon, name) {

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`;

    try {

        const response = await fetch(url);
        const data = await response.json();
console.log(data)
        cityName.innerText = name;
        temp.innerText = data.current.temperature_2m + "°C";
        weather.innerText = weatherText(data.current.weather_code);
        humidity.innerText = data.current.relative_humidity_2m + "%";
        wind.innerText = data.current.wind_speed_10m + " km/h";
        feels.innerText = data.current.apparent_temperature + "°C";

        showForecast(data);

    } catch (error) {
        console.log(error);
        alert("Weather data load nahi ho saka.");
    }

}

// Search
searchBtn.addEventListener("click", async () => {

    const city = cityInput.value.trim();

    if(city === ""){
        alert("Please enter city name.");
        return;
    }

    const geoURL = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`;

    try {

        const response = await fetch(geoURL);
        const data = await response.json();

        if(!data.results){
            alert("City not found.");
            return;
        }

        const place = data.results[0];

        getWeather(
            place.latitude,
            place.longitude,
            place.name
        );

    } catch(error){
        console.log(error);
    }

});

// Current Location
locationBtn.addEventListener("click", () => {

    navigator.geolocation.getCurrentPosition(

        function(position){

            getWeather(
                position.coords.latitude,
                position.coords.longitude,
                "Current Location"
            );

        },

        function(){
            alert("Location access denied.");
        }

    );

});

// Default City
getWeather(24.8607, 67.0011, "Karachi");