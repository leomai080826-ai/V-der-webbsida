// When the page loads: show weather for your location
navigator.geolocation.getCurrentPosition(function(position) {
  var lat = position.coords.latitude;
  var lon = position.coords.longitude;
  getCityName(lat, lon);
  getWeather(lat, lon);
});

// When you search: run searchCity
var cityForm = document.getElementById("cityForm");
if (cityForm) {
  cityForm.addEventListener("submit", searchCity);
}


function searchCity(event) {
  event.preventDefault();
  var city = document.getElementById("cityInput").value;

  fetch("https://geocoding-api.open-meteo.com/v1/search?name=" + encodeURIComponent(city) + "&count=1&language=en")
    .then(response => response.json())
    .then(showSearchResult);
}


function showSearchResult(result) {
  if (!result.results) {
    document.getElementById("city").textContent = "City not found";
    return;
  }

  var place = result.results[0];
  document.getElementById("city").textContent = place.name;
  getWeather(place.latitude, place.longitude);
}


function getCityName(lat, lon) {
  fetch("https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=" + lat + "&longitude=" + lon + "&localityLanguage=en")
    .then(response => response.json())
    .then(function(place) {
      document.getElementById("city").textContent = place.city || place.locality;
    });
}


function getWeather(lat, lon) {
  var url = "https://api.open-meteo.com/v1/forecast?latitude=" + lat + "&longitude=" + lon
    + "&current=temperature_2m,wind_speed_10m"
    + "&daily=temperature_2m_max,temperature_2m_min,precipitation_sum"
    + "&timezone=auto";

  fetch(url)
    .then(response => response.json())
    .then(showWeather);
}


function showWeather(data) {


  showForecast(data);
}


function showForecast(data) {
  var forecast = document.getElementById("forecast");
  forecast.textContent = "";

  for (var i = 0; i < 7; i++) {
    var date = new Date(data.daily.time[i] + "T12:00");
    var weekday = date.toLocaleDateString("en", { weekday: "long" });

    var day = document.createElement("div");
    day.id = "day" + i;
    day.className = "day";
    day.textContent = weekday + "   " + data.daily.temperature_2m_max[i] + "° / " + data.daily.temperature_2m_min[i] + "°   " + data.daily.precipitation_sum[i] + " mm";
    forecast.appendChild(day);
  }
}