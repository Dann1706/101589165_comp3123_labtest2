import axios from 'axios'
import { defer, map } from 'rxjs'

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY

const BASE_URL = "https://api.openweathermap.org/data/2.5/weather"

// Temporary debugging
console.log("API key loaded:", Boolean(API_KEY))

export const getWeather = (city) => {
    return defer(() => 
        axios.get(BASE_URL, {
            timeout: 10000,
            params: {
                q: city,
                appid: API_KEY,
                units: "metric"
            },
        }) 
    ).pipe(
        map((response) => response.data)
    )
}