import { useState, useEffect } from 'react'
import SearchBar from './components/SearchBar'
import WeatherCard from './components/WeatherCard'
import { getWeather } from './services/weatherService'
import './App.css'
import WeatherDetails from './components/WeatherDetails'

function App() {

    const [city, setCity] = useState('Toronto')
    const [weather, setWeather] = useState(null)
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(true)

    useEffect(() => {

        setError('')
        setLoading(true)

        const subscription = getWeather(city).subscribe({
            next: (data) => {
                setWeather(data)
                setLoading(false)
            },
            error: (err) => {
                setWeather(null)
                setError(err.response?.data?.message || 'Unable to fetch weather')
                setLoading(false)
            }
        })

        return () => subscription.unsubscribe()

    }, [city])

    return (
        <div className="app">

            <h1>Weather App</h1>

            <SearchBar onSearch={setCity} />

            {loading && <p>Loading weather...</p>}

            {error && <p className="error">{error}</p>}

            {!loading && weather && (
                <>
                    <WeatherCard weather={weather} />
                    <WeatherDetails weather={weather} />
                </>
)}

        </div>
    )
}

export default App