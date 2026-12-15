navigator.geolocation.getCurrentPosition(position => {
  const lat = position.coords.latitude;
  const lon = position.coords.longitude;

    fetch("https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=" + lat + "&longitude=" + lon + "&localityLanguage=en")
    .then(response => response.json())
    .then(place => {
      document.getElementById("city").textContent = place.city || place.locality;
    });

  fetch("https://api.open-meteo.com/v1/forecast?latitude=" + lat + "&longitude=" + lon + "&current=temperature_2m,wind_speed_10m&timezone=auto")
    .then(response => response.json())
    .then(data => {
      document.getElementById("temp").textContent = data.current.temperature_2m + "°C";
      document.getElementById("wind").textContent = data.current.wind_speed_10m + " km/h";
    });
});

const cityForm = document.getElementById("cityForm");
if (cityForm) {
  cityForm.addEventListener("submit", event => {
    event.preventDefault();
    const cityInput = document.getElementById("cityInput").value;

    fetch("https://geocoding-api.open-meteo.com/v1/search?name=" + encodeURIComponent(cityInput) + "&count=1&language=en")
      .then(response => response.json())
      .then(result => {
        if (!result.results) {
          document.getElementById("city").textContent = "City not found";
          return;
        }

        const place = result.results[0];
        document.getElementById("city").textContent = place.name;

        const lat = place.latitude;
        const lon = place.longitude;

        fetch("https://api.open-meteo.com/v1/forecast?latitude=" + lat + "&longitude=" + lon
          + "&current=temperature_2m,wind_speed_10m"
          + "&daily=temperature_2m_max,temperature_2m_min"
          + "&timezone=auto")
          .then(response => response.json())
          .then(data => {
            // Current weather
            document.getElementById("temp").textContent = data.current.temperature_2m + "°C";
            document.getElementById("wind").textContent = data.current.wind_speed_10m + " km/h";
            document.getElementById("time").textContent = "Updated: " + data.current.time;

            // 7-day forecast
            const forecast = document.getElementById("forecast");
            forecast.innerHTML = "";

            for (let i = 0; i < data.daily.time.length; i++) {
              const date = data.daily.time[i];
              const max = data.daily.temperature_2m_max[i];
              const min = data.daily.temperature_2m_min[i];

              forecast.innerHTML += "<p>" + date + ": " + min + "°C / " + max + "°C</p>";
            }
          });
      });
  });
}