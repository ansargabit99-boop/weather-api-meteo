async function weatherData() {
  const response = await fetch(
    "https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.405&current_weather=true&hourly=relativehumidity_2m,apparent_temperature,precipitation&timezone=Europe/Berlin"
  );

  const data = await response.json();
  console.log(data);

  // Current weather
  const temp = Math.round(data.current_weather.temperature);
  const windSpeed = data.current_weather.windspeed;
  const feelsLike = Math.round(data.hourly.apparent_temperature[0]);
  const humidity = data.hourly.relativehumidity_2m[0];
  const precipitation = data.hourly.precipitation[0];

  // Format date nicely
  const date = new Date(data.current_weather.time).toLocaleString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  // Full HTML with classes
  document.querySelector('main').innerHTML = `
    <section class="current-weather">
      <div class="weather-card">
        <div class="weather-info">
          <div class="location-info">
            <h4 class="location">Berlin, Germany</h4>
            <span class="date">${date}</span>
          </div>
          <div class="temperature-section">
            <img src="assets/images/icon-sunny.webp" alt="Sunny" class="weather-icon">
            <p class="temperature">${temp}°</p>
          </div>
        </div>
      </div>
      <div class="weather-stats">
        <div class="stat-card">
          <span class="stat-label">Feels Like</span>
          <span class="stat-value">${feelsLike}°</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">Humidity</span>
          <span class="stat-value">${humidity}%</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">Wind</span>
          <span class="stat-value">${windSpeed} km/h</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">Precipitation</span>
          <span class="stat-value">${precipitation} mm</span>
        </div>
      </div>
    </section>

    <section class="hourly-forecast">
      <div class="forecast-header">
        <h5 class="forecast-title">Hourly forecast</h5>
        <button class="day-selector">
          Tuesday
          <img src="assets/images/icon-dropdown.svg" alt="Dropdown" class="dropdown-icon">
        </button>
      </div>
      <div class="hourly-list">
        <div class="hourly-item">
          <div class="hour-info">
            <img src="assets/images/icon-overcast.webp" alt="Overcast" class="hour-icon">
            <span class="hour-time">3pm</span>
          </div>
          <span class="hour-temp">20°</span>
        </div>
        <div class="hourly-item">
          <div class="hour-info">
            <img src="assets/images/icon-partly-cloudy.webp" alt="Partly Cloudy" class="hour-icon">
            <span class="hour-time">4pm</span>
          </div>
          <span class="hour-temp">20°</span>
        </div>
        <div class="hourly-item">
          <div class="hour-info">
            <img src="assets/images/icon-sunny.webp" alt="Sunny" class="hour-icon">
            <span class="hour-time">5pm</span>
          </div>
          <span class="hour-temp">20°</span>
        </div>
        <div class="hourly-item">
          <div class="hour-info">
            <img src="assets/images/icon-overcast.webp" alt="Overcast" class="hour-icon">
            <span class="hour-time">6pm</span>
          </div>
          <span class="hour-temp">19°</span>
        </div>
        <div class="hourly-item">
          <div class="hour-info">
            <img src="assets/images/icon-snow.webp" alt="Snow" class="hour-icon">
            <span class="hour-time">7pm</span>
          </div>
          <span class="hour-temp">18°</span>
        </div>
        <div class="hourly-item">
          <div class="hour-info">
            <img src="assets/images/icon-fog.webp" alt="Fog" class="hour-icon">
            <span class="hour-time">8pm</span>
          </div>
          <span class="hour-temp">18°</span>
        </div>
        <div class="hourly-item">
          <div class="hour-info">
            <img src="assets/images/icon-snow.webp" alt="Snow" class="hour-icon">
            <span class="hour-time">9pm</span>
          </div>
          <span class="hour-temp">17°</span>
        </div>
        <div class="hourly-item">
          <div class="hour-info">
            <img src="assets/images/icon-overcast.webp" alt="Overcast" class="hour-icon">
            <span class="hour-time">10pm</span>
          </div>
          <span class="hour-temp">17°</span>
        </div>
      </div>
    </section>

    <section class="daily-forecast">
      <h6 class="daily-title">Daily Forecast</h6>
      <div class="daily-list">
        <div class="daily-item">
          <div class="day-info">
            <span class="day-name">Tue</span>
            <img src="assets/images/icon-rain.webp" alt="Rain" class="day-icon">
          </div>
          <div class="day-temps">
            <span class="day-high">20°</span>
            <span class="day-low">14°</span>
          </div>
        </div>
        <div class="daily-item">
          <div class="day-info">
            <span class="day-name">Wed</span>
            <img src="assets/images/icon-drizzle.webp" alt="Drizzle" class="day-icon">
          </div>
          <div class="day-temps">
            <span class="day-high">21°</span>
            <span class="day-low">15°</span>
          </div>
        </div>
        <div class="daily-item">
          <div class="day-info">
            <span class="day-name">Thu</span>
            <img src="assets/images/icon-sunny.webp" alt="Sunny" class="day-icon">
          </div>
          <div class="day-temps">
            <span class="day-high">24°</span>
            <span class="day-low">14°</span>
          </div>
        </div>
        <div class="daily-item">
          <div class="day-info">
            <span class="day-name">Fri</span>
            <img src="assets/images/icon-partly-cloudy.webp" alt="Partly Cloudy" class="day-icon">
          </div>
          <div class="day-temps">
            <span class="day-high">25°</span>
            <span class="day-low">13°</span>
          </div>
        </div>
        <div class="daily-item">
          <div class="day-info">
            <span class="day-name">Sat</span>
            <img src="assets/images/icon-storm.webp" alt="Storm" class="day-icon">
          </div>
          <div class="day-temps">
            <span class="day-high">21°</span>
            <span class="day-low">15°</span>
          </div>
        </div>
        <div class="daily-item">
          <div class="day-info">
            <span class="day-name">Sun</span>
            <img src="assets/images/icon-snow.webp" alt="Snow" class="day-icon">
          </div>
          <div class="day-temps">
            <span class="day-high">25°</span>
            <span class="day-low">16°</span>
          </div>
        </div>
        <div class="daily-item">
          <div class="day-info">
            <span class="day-name">Mon</span>
            <img src="assets/images/icon-fog.webp" alt="Fog" class="day-icon">
          </div>
          <div class="day-temps">
            <span class="day-high">24°</span>
            <span class="day-low">15°</span>
          </div>
        </div>
      </div>
    </section>
  `;
}
weatherData()