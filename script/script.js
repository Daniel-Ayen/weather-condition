
        document.addEventListener('DOMContentLoaded', function() {
            const themeToggle = document.getElementById('theme-toggle');
            const cityInput = document.getElementById('city-input');
            const searchBtn = document.getElementById('search-btn');
            const weatherData = document.getElementById('weather-data');
            
            // API Key - In a real app, this should be secured on the backend
            const API_KEY = 'demo_key'; // Replace with actual API key
            const BASE_URL = 'https://api.openweathermap.org/data/2.5';
            
            // Check for saved theme preference
            const savedTheme = localStorage.getItem('theme') || 'light';
            if (savedTheme === 'dark') {
                document.body.classList.add('dark-mode');
                themeToggle.innerHTML = '<i>☀️</i>';
            }
            
            // Theme toggle functionality
            themeToggle.addEventListener('click', function() {
                document.body.classList.toggle('dark-mode');
                
                if (document.body.classList.contains('dark-mode')) {
                    localStorage.setItem('theme', 'dark');
                    themeToggle.innerHTML = '<i>☀️</i>';
                } else {
                    localStorage.setItem('theme', 'light');
                    themeToggle.innerHTML = '<i>🌙</i>';
                }
            });
            
            // Search functionality
            searchBtn.addEventListener('click', fetchWeather);
            cityInput.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    fetchWeather();
                }
            });
            
            // Fetch weather on page load
            fetchWeather();
            
            function fetchWeather() {
                const city = cityInput.value.trim();
                if (!city) return;
                
                // Show loading state
                weatherData.innerHTML = `
                    <div class="loading">
                        <i class="wi wi-day-sunny" style="font-size: 3rem;"></i>
                        <p>Loading weather data for ${city}...</p>
                    </div>
                `;
                
                // In a real app, you would make an API call here
                // For demo purposes, we'll use mock data
                setTimeout(() => {
                    displayWeatherData(getMockWeatherData(city));
                }, 1000);
            }
            
            function getMockWeatherData(city) {
                // Generate mock weather data based on city name
                const cities = {
                    'New York': { temp: 22, humidity: 65, wind: 12, condition: 'Clear' },
                    'London': { temp: 15, humidity: 80, wind: 8, condition: 'Clouds' },
                    'Tokyo': { temp: 28, humidity: 70, wind: 6, condition: 'Rain' },
                    'Paris': { temp: 18, humidity: 75, wind: 10, condition: 'Partly Cloudy' },
                    'Sydney': { temp: 25, humidity: 60, wind: 15, condition: 'Sunny' },
                    'Dubai': { temp: 35, humidity: 40, wind: 5, condition: 'Sunny' }
                };
                
                const cityData = cities[city] || { 
                    temp: Math.floor(Math.random() * 35) + 5, 
                    humidity: Math.floor(Math.random() * 50) + 30, 
                    wind: Math.floor(Math.random() * 20) + 5, 
                    condition: ['Clear', 'Clouds', 'Rain', 'Snow'][Math.floor(Math.random() * 4)]
                };
                
                return {
                    location: {
                        name: city,
                        country: 'US'
                    },
                    current: {
                        temp: cityData.temp,
                        humidity: cityData.humidity,
                        pressure: 1013,
                        wind_speed: cityData.wind,
                        weather: [
                            {
                                main: cityData.condition,
                                description: cityData.condition.toLowerCase(),
                                icon: getWeatherIcon(cityData.condition)
                            }
                        ]
                    },
                    forecast: [
                        { day: 'Tomorrow', temp: cityData.temp + Math.floor(Math.random() * 5) - 2, condition: getRandomCondition(), icon: getWeatherIcon(getRandomCondition()) },
                        { day: getDayName(2), temp: cityData.temp + Math.floor(Math.random() * 5) - 2, condition: getRandomCondition(), icon: getWeatherIcon(getRandomCondition()) },
                        { day: getDayName(3), temp: cityData.temp + Math.floor(Math.random() * 5) - 2, condition: getRandomCondition(), icon: getWeatherIcon(getRandomCondition()) },
                        { day: getDayName(4), temp: cityData.temp + Math.floor(Math.random() * 5) - 2, condition: getRandomCondition(), icon: getWeatherIcon(getRandomCondition()) },
                        { day: getDayName(5), temp: cityData.temp + Math.floor(Math.random() * 5) - 2, condition: getRandomCondition(), icon: getWeatherIcon(getRandomCondition()) }
                    ]
                };
            }
            
            function getDayName(offset) {
                const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
                const today = new Date().getDay();
                return days[(today + offset) % 7];
            }
            
            function getRandomCondition() {
                const conditions = ['Clear', 'Clouds', 'Rain', 'Snow', 'Thunderstorm'];
                return conditions[Math.floor(Math.random() * conditions.length)];
            }
            
            function getWeatherIcon(condition) {
                const iconMap = {
                    'Clear': 'wi-day-sunny',
                    'Clouds': 'wi-cloudy',
                    'Rain': 'wi-rain',
                    'Snow': 'wi-snow',
                    'Thunderstorm': 'wi-thunderstorm',
                    'Partly Cloudy': 'wi-day-cloudy'
                };
                return iconMap[condition] || 'wi-day-sunny';
            }
            
            function displayWeatherData(data) {
                const { location, current, forecast } = data;
                
                weatherData.innerHTML = `
                    <div class="current-weather">
                        <div class="weather-main">
                            <h2 class="location">${location.name}, ${location.country}</h2>
                            <div class="weather-icon">
                                <i class="wi ${current.weather[0].icon}"></i>
                            </div>
                            <div class="temperature">${Math.round(current.temp)}°C</div>
                            <div class="weather-desc">${current.weather[0].main}</div>
                            <div class="date">${new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</div>
                        </div>
                        
                        <div class="weather-details">
                            <div class="detail-card">
                                <i class="wi wi-humidity"></i>
                                <div class="detail-value">${current.humidity}%</div>
                                <div class="detail-label">Humidity</div>
                            </div>
                            <div class="detail-card">
                                <i class="wi wi-strong-wind"></i>
                                <div class="detail-value">${current.wind_speed} km/h</div>
                                <div class="detail-label">Wind Speed</div>
                            </div>
                            <div class="detail-card">
                                <i class="wi wi-barometer"></i>
                                <div class="detail-value">${current.pressure} hPa</div>
                                <div class="detail-label">Pressure</div>
                            </div>
                            <div class="detail-card">
                                <i class="wi wi-sunrise"></i>
                                <div class="detail-value">06:24 AM</div>
                                <div class="detail-label">Sunrise</div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="forecast">
                        <h2>5-Day Forecast</h2>
                        <div class="forecast-cards">
                            ${forecast.map(day => `
                                <div class="forecast-card">
                                    <div class="forecast-day">${day.day}</div>
                                    <div class="forecast-icon">
                                        <i class="wi ${day.icon}"></i>
                                    </div>
                                    <div class="forecast-temp">${Math.round(day.temp)}°C</div>
                                    <div class="forecast-desc">${day.condition}</div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `;
            }
        });
 