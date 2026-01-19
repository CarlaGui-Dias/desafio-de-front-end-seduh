import React, { useState } from 'react'
import './App.css'

// Dados das cidades do desafio
const CITIES = [
  { 
    id: 1, 
    name: 'Dallol', 
    country: 'Etiópia', 
    countryCode: 'ET', 
    temp: 40, 
    condition: 'Extremamente Quente',
    humidity: 15,
    windSpeed: 12,
    feelsLike: 45
  },
  { 
    id: 2, 
    name: 'Fairbanks', 
    country: 'Estados Unidos', 
    countryCode: 'EUA', 
    temp: -15, 
    condition: 'Extremamente Frio',
    humidity: 70,
    windSpeed: 8,
    feelsLike: -25
  },
  { 
    id: 3, 
    name: 'Londres', 
    country: 'Reino Unido', 
    countryCode: 'GB', 
    temp: 12, 
    condition: 'Nublado',
    humidity: 85,
    windSpeed: 18,
    feelsLike: 10
  },
  { 
    id: 4, 
    name: 'Recife', 
    country: 'Brasil', 
    countryCode: 'BR', 
    temp: 28, 
    condition: 'Ensolarado',
    humidity: 75,
    windSpeed: 10,
    feelsLike: 31
  },
  { 
    id: 5, 
    name: 'Vancouver', 
    country: 'Canadá', 
    countryCode: 'CA', 
    temp: 8, 
    condition: 'Chuvoso',
    humidity: 80,
    windSpeed: 15,
    feelsLike: 5
  },
  { 
    id: 6, 
    name: 'Yakutsk', 
    country: 'Rússia', 
    countryCode: 'RU', 
    temp: -35, 
    condition: 'Extremamente Frio',
    humidity: 65,
    windSpeed: 5,
    feelsLike: -45
  }
]

// Tipos TypeScript
interface City {
  id: number
  name: string
  country: string
  countryCode: string
  temp: number
  condition: string
  humidity: number
  windSpeed: number
  feelsLike: number
}

// Tela de detalhes da cidade
interface CityDetailProps {
  city: City
  onBack: () => void
}

const CityDetailScreen: React.FC<CityDetailProps> = ({ city, onBack }) => {
  return (
    <div className="city-detail-screen">
      <button className="back-button" onClick={onBack}>
        ← Voltar
      </button>
      
      <header className="detail-header">
        <h1 className="detail-title">{city.name}</h1>
        <p className="detail-country">{city.country} - {city.countryCode}</p>
      </header>

      <div className="temperature-display">
        <span className="main-temperature">{city.temp}°C</span>
        <span className="feels-like">Sensação: {city.feelsLike}°C</span>
      </div>

      <div className="condition-display">
        <h2>{city.condition}</h2>
      </div>

      <div className="weather-details-grid">
        <div className="detail-card">
          <span className="detail-label">Umidade</span>
          <span className="detail-value">{city.humidity}%</span>
        </div>
        
        <div className="detail-card">
          <span className="detail-label">Velocidade do Vento</span>
          <span className="detail-value">{city.windSpeed} km/h</span>
        </div>
        
        <div className="detail-card">
          <span className="detail-label">Sensação Térmica</span>
          <span className="detail-value">{city.feelsLike}°C</span>
        </div>
        
        <div className="detail-card">
          <span className="detail-label">País</span>
          <span className="detail-value">{city.country}</span>
        </div>
      </div>
    </div>
  )
}

// Componente principal
function App() {
  const [selectedCity, setSelectedCity] = useState<City | null>(null)
  const [viewMode, setViewMode] = useState<'list' | 'detail'>('list')

  // Função para selecionar cidade
  const handleSelectCity = (city: City) => {
    setSelectedCity(city)
  }

  // Função para ver detalhes
  const handleViewDetails = (city: City) => {
    setSelectedCity(city)
    setViewMode('detail')
  }

  // Função para voltar à lista
  const handleBackToList = () => {
    setViewMode('list')
  }

  // Tela de detalhes
  if (viewMode === 'detail' && selectedCity) {
    return <CityDetailScreen city={selectedCity} onBack={handleBackToList} />
  }

  // Tela principal apenas com lista de cidades
  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">Clima</h1>
        <p className="app-subtitle">Selecione uma cidade</p>
      </header>

      <main className="app-main">
        <div className="cities-container">
          {CITIES.map((city) => (
            <div 
              key={city.id}
              className={`city-card ${selectedCity?.id === city.id ? 'selected' : ''}`}
              onClick={() => handleSelectCity(city)}
            >
              <div className="city-info">
                <h3 className="city-name">{city.name}</h3>
                <p className="city-country">{city.country} - {city.countryCode}</p>
              </div>
              
              {selectedCity?.id === city.id && (
                <div className="city-details">
                  <div className="temperature">
                    <span className="temp-value">{city.temp}°C</span>
                  </div>
                  <p className="condition">{city.condition}</p>
                  <button 
                    className="details-button"
                    onClick={(e) => {
                      e.stopPropagation()
                      handleViewDetails(city)
                    }}
                  >
                    Ver Detalhes →
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </main>

      <footer className="app-footer">
        <p>Desafio Frontend - Previsão do Tempo</p>
      </footer>
    </div>
  )
}

export default App