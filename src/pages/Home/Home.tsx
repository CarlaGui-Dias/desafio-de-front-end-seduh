// REMOVA todo o conteúdo atual e substitua por:
import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { CITIES, CITY_TEMPERATURES, WEATHER_CONDITIONS } from '../../utils/constants'
import './Home.css'

interface WeatherData {
  city: string
  country: string
  temperature: number
  condition: string
  icon: string
  humidity: number
  windSpeed: number
}

const Home: React.FC = () => {
  const [selectedCity, setSelectedCity] = useState<number>(4) // Recife como padrão
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const navigate = useNavigate()

  // Carrega dados da cidade quando muda
  useEffect(() => {
    const city = CITIES.find(c => c.id === selectedCity)
    if (!city) return

    const tempRange = CITY_TEMPERATURES[selectedCity]
    const condition = tempRange.characteristic
    const conditionInfo = WEATHER_CONDITIONS[condition]

    const weatherData: WeatherData = {
      city: city.name,
      country: city.country,
      temperature: Math.floor((tempRange.min + tempRange.max) / 2),
      condition: condition,
      icon: conditionInfo.icon,
      humidity: selectedCity === 5 ? 85 : selectedCity === 3 ? 78 : 65,
      windSpeed: selectedCity === 2 || selectedCity === 6 ? 25 : 12
    }

    setWeather(weatherData)
  }, [selectedCity])

  // Carrega dados iniciais
  useEffect(() => {
    const city = CITIES.find(c => c.id === 4) // Recife
    if (!city) return

    const tempRange = CITY_TEMPERATURES[4]
    const condition = tempRange.characteristic
    const conditionInfo = WEATHER_CONDITIONS[condition]

    const weatherData: WeatherData = {
      city: city.name,
      country: city.country,
      temperature: Math.floor((tempRange.min + tempRange.max) / 2),
      condition: condition,
      icon: conditionInfo.icon,
      humidity: 65,
      windSpeed: 12
    }

    setWeather(weatherData)
  }, [])

  const handleCityClick = (cityId: number) => {
    setSelectedCity(cityId)
  }

  const handleViewDetails = (cityId: number) => {
    navigate(`/city/${cityId}`)
  }

  return (
    <div className="home-container">
      <header className="app-header">
        <h1 className="app-title">🌤️ Clima</h1>
        <p className="app-subtitle">Selecione uma cidade</p>
      </header>

      <main className="main-content">
        <div className="cities-grid">
          {CITIES.map(city => {
            const isSelected = selectedCity === city.id
            
            return (
              <div 
                key={city.id} 
                className={`city-card ${isSelected ? 'selected' : ''}`}
                onClick={() => handleCityClick(city.id)}
              >
                <div className="city-info">
                  <h3 className="city-name">{city.name}</h3>
                  <p className="city-country">{city.country} - {city.countryCode}</p>
                </div>
                
                {isSelected && weather && (
                  <div className="weather-preview">
                    <div className="temperature-preview">
                      <span className="temp-icon">{weather.icon}</span>
                      <span className="temp-value">{weather.temperature}°C</span>
                    </div>
                    <p className="weather-condition">{weather.condition}</p>
                    <button 
                      className="details-button"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleViewDetails(city.id)
                      }}
                    >
                      Ver Detalhes →
                    </button>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {weather && (
          <div className="weather-summary">
            <div className="summary-header">
              <h2>🌍 {weather.city}, {weather.country}</h2>
              <div className="current-temp">
                <span className="temp-icon-large">{weather.icon}</span>
                <span className="temp-large">{weather.temperature}°C</span>
              </div>
            </div>
            
            <div className="weather-details-grid">
              <div className="detail-card">
                <span className="detail-label">Condição</span>
                <span className="detail-value">{weather.condition}</span>
              </div>
              <div className="detail-card">
                <span className="detail-label">Umidade</span>
                <span className="detail-value">{weather.humidity}%</span>
              </div>
              <div className="detail-card">
                <span className="detail-label">Vento</span>
                <span className="detail-value">{weather.windSpeed} km/h</span>
              </div>
            </div>
            
            <button 
              className="full-details-button"
              onClick={() => handleViewDetails(selectedCity)}
            >
              Ver Previsão Completa →
            </button>
          </div>
        )}
      </main>
    </div>
  )
}

export default Home