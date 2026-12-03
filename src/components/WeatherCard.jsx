import { MapPin } from 'lucide-react'

function WeatherCard( {weather} ){

    const iconUrl = `https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`

    return(

        <div className='weather-card'>
            <div className='location'>
                <MapPin size={22}> 

                </MapPin>
                <h2>
                    {weather.name}, {weather.sys.country}
                </h2>

            </div>

            <img
            src='iconUrl'
            alt={weather.weather[0].description}
            className='weather-icon'>
            </img>

            <h1 className='temperature'>
                {Math.round(weather.main.temp)}°C
            </h1>

            <h3 className='weather-condition'>
                {weather.weather[0].main}
            </h3>

            <p>
                {weather.weather[0].description}
            </p>

            <p>
                Feels like {Math.round(weather.main.feels_like)}°C
            </p>

            <div className="temperature-range">
                <span>Low: {Math.round(weather.main.temp_min)}°C</span>
                <span>High: {Math.round(weather.main.temp_max)}°C</span>
            </div>
            
        </div>
    )
}