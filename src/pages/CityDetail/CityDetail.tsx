// REMOVA todo o conteúdo atual e substitua por:
import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { CITIES, CITY_TEMPERATURES, WEATHER_CONDITIONS } from '../../utils/constants'
import './CityDetail.css'

interface ForecastDay {
  day: string
  maxTemp: number
  minTemp: number
  condition: string
  icon: string
}

const CityDetail: React.FC = () => {
  const { cityId } = useParams<{ cityId: string }>()
  const navigate = useNavigate()
  const [weather, setWeather] = useState<any>(null)
  const [forecast, setForecast] = useState<ForecastDay[]>([])

  useEffect(() => {
    if (!cityId) return

    const id = parseInt(cityId)
    const city = CITIES.find(c => c.id === id)
    
    if (!city) {
      navigate('/')
      return
    }

    const tempRange = CITY_TEMPERATURES[id]
    const condition = tempRange.characteristic
    const conditionInfo = WEATHER_CONDITIONS[condition]

    // Dados do clima atual
    const weatherData = {
      city: city.name,
      country: city.country,
      temperature: Math.floor((tempRange.min + tempRange.max) / 2),
      feelsLike: Math.floor((tempRange.min + tempRange.max) / 2) + 2,
      humidity: id === 5 ? 85 : id === 3 ? 78 : 65,
      windSpeed: id === 2 || id === 6 ? 25 : 12,
      pressure: 1013,
      condition: condition,
      icon: conditionInfo.icon,
      description: conditionInfo.description,
      sunrise: '06:00',
      sunset: '18:00',
      visibility: 10,
      uvIndex: id === 1 ? 11 : 6,
      tempMin: tempRange.min,
      tempMax: tempRange.max
    }

    // Previsão para 5 dias
    const days = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']
    const forecastData: ForecastDay[] = Array.from({ length: 5 }, (_, i) => {
      const date = new Date()
      date.setDate(date.getDate() + i)
      return {
        day: days[date.getDay()],
        maxTemp: tempRange.max - i,
        minTemp: tempRange.min + i,
        condition: condition,
        icon: conditionInfo.icon
      }
    })

    setWeather(weatherData)
    setForecast(forecastData)
  }, [cityId, navigate])

  if (!weather) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Carregando dados...</p>
      </div>
    )
  }

  return (
    <div className="city-detail-container">
      <button className="back-button" onClick={() => navigate('/')}>
        ← Voltar para cidades
      </button>
      
      <header className="city-header">
        <h1>{weather.city}, {weather.country}</h1>
        <div className="current-weather">
          <span className="weather-icon-large">{weather.icon}</span>
          <div className="temperature-large">
            <span className="temp-value">{weather.temperature}°C</span>
            <span className="temp-feels">Sensação: {weather.feelsLike}°C</span>
          </div>
        </div>
        <p className="weather-description">{weather.description}</p>
      </header>

      <div className="weather-details">
        <div className="detail-item">
          <span className="detail-label">🌡 Mínima</span>
          <span className="detail-value">{weather.tempMin}°C</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">🌡 Máxima</span>
          <span className="detail-value">{weather.tempMax}°C</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">💨 Vento</span>
          <span className="detail-value">{weather.windSpeed} km/h</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">💧 Umidade</span>
          <span className="detail-value">{weather.humidity}%</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">☀️ Índice UV</span>
          <span className="detail-value">{weather.uvIndex}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">👁️ Visibilidade</span>
          <span className="detail-value">{weather.visibility} km</span>
        </div>
      </div>

      <section className="forecast-section">
        <h2>Previsão para 5 dias</h2>
        <div className="forecast-grid">
          {forecast.map((day, index) => (
            <div key={index} className="forecast-card">
              <h3>{day.day}</h3>
              <span className="forecast-icon">{day.icon}</span>
              <div className="forecast-temps">
                <span className="temp-max">{day.maxTemp}°C</span>
                <span className="temp-min">{day.minTemp}°C</span>
              </div>
              <p className="forecast-condition">{day.condition}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default CityDetail