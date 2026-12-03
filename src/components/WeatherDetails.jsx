function WeatherDetails({ weather }) {

    return (
        <div className="weather-details">

            <div className="detail-card">
                <span>💧 Humidity</span>
                <h3>{weather.main.humidity}%</h3>
            </div>

            <div className="detail-card">
                <span>💨 Wind Speed</span>
                <h3>{weather.wind.speed} m/s</h3>
            </div>

            <div className="detail-card">
                <span>🌡️ Pressure</span>
                <h3>{weather.main.pressure} hPa</h3>
            </div>

            <div className="detail-card">
                <span>👁️ Visibility</span>
                <h3>{weather.visibility / 1000} km</h3>
            </div>

            <div className="detail-card">
                <span>☁️ Cloudiness</span>
                <h3>{weather.clouds.all}%</h3>
            </div>

            <div className="detail-card">
                <span>🧭 Wind Direction</span>
                <h3>{weather.wind.deg}°</h3>
            </div>

        </div>
    )
}

export default WeatherDetails