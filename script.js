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